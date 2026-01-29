import { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useTaskStore } from '@/lib/stores/tasks';
import { useAuthStore } from '@/lib/stores/auth';
import { usePartnerStore } from '@/lib/stores/partner';
import { useThemeStore } from '@/lib/stores/theme';
import { useAnalyticsStore, CategoryStats } from '@/lib/stores/analytics';
import { useInsightsStore } from '@/lib/stores/insights';
import { BurnoutRiskCard } from '@/components/insights/BurnoutRiskCard';
import { InsightCard } from '@/components/insights/InsightCard';
import { BalanceTrendChart } from '@/components/charts/BalanceTrendChart';
import { CategoryDeepDive } from '@/components/insights/CategoryDeepDive';
import { brand } from '@/constants/Colors';

const CATEGORY_CONFIG: Record<string, { icon: string; label: string; color: string }> = {
  logistics: { icon: 'truck', label: 'Logistics', color: '#6B8CAE' },
  sustenance: { icon: 'cutlery', label: 'Sustenance', color: '#8B9A46' },
  facilities: { icon: 'home', label: 'Facilities', color: '#C75B39' },
  finance: { icon: 'credit-card', label: 'Finance', color: '#D4A5A5' },
  other: { icon: 'ellipsis-h', label: 'Other', color: '#B8AFA9' },
};

const CATEGORIES = ['logistics', 'sustenance', 'facilities', 'finance', 'other'];

function BalanceMeter({ percentage }: { percentage: number }) {
  const { getEffectiveTheme } = useThemeStore();
  const isDark = getEffectiveTheme() === 'dark';

  // Calculate how far from balanced (50%)
  const deviation = Math.abs(percentage - 50);
  let status: 'balanced' | 'slight' | 'unbalanced';
  let statusText: string;
  let statusColor: string;

  if (deviation <= 10) {
    status = 'balanced';
    statusText = 'Well Balanced';
    statusColor = brand.accent;
  } else if (deviation <= 25) {
    status = 'slight';
    statusText = 'Slightly Uneven';
    statusColor = brand.secondary;
  } else {
    status = 'unbalanced';
    statusText = 'Needs Attention';
    statusColor = brand.primary;
  }

  return (
    <View style={[styles.balanceCard, isDark && styles.cardDark]}>
      <View style={styles.balanceHeader}>
        <Text style={[styles.balanceTitle, isDark && styles.textDark]}>
          Task Balance
        </Text>
        <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>
            {statusText}
          </Text>
        </View>
      </View>

      <View style={styles.meterContainer}>
        <View style={[styles.meterBar, isDark && styles.meterBarDark]}>
          <View
            style={[
              styles.meterFill,
              { width: `${percentage}%` },
            ]}
          />
          {/* Center marker */}
          <View style={styles.meterCenter} />
        </View>
        <View style={styles.meterLabels}>
          <Text style={[styles.meterLabel, isDark && styles.textMutedDark]}>
            You ({percentage}%)
          </Text>
          <Text style={[styles.meterLabel, isDark && styles.textMutedDark]}>
            Partner ({100 - percentage}%)
          </Text>
        </View>
      </View>

      <Text style={[styles.balanceHint, isDark && styles.textMutedDark]}>
        {status === 'balanced'
          ? 'Great teamwork! Tasks are evenly distributed.'
          : percentage > 50
          ? 'You have more tasks. Consider delegating some.'
          : 'Your partner has more tasks. Offer to help!'}
      </Text>
    </View>
  );
}

function WeeklyStatsCard() {
  const { getEffectiveTheme } = useThemeStore();
  const isDark = getEffectiveTheme() === 'dark';

  const profile = useAuthStore((state) => state.profile);
  const { partner } = usePartnerStore();
  const getCurrentWeekStats = useAnalyticsStore((state) => state.getCurrentWeekStats);
  const getPreviousWeekStats = useAnalyticsStore((state) => state.getPreviousWeekStats);
  const getCompletionStreak = useAnalyticsStore((state) => state.getCompletionStreak);

  const currentWeek = getCurrentWeekStats();
  const previousWeek = getPreviousWeekStats();
  const streak = getCompletionStreak();

  const weekChange = currentWeek.totalCompleted - previousWeek.totalCompleted;
  const weekChangePercent = previousWeek.totalCompleted > 0
    ? Math.round((weekChange / previousWeek.totalCompleted) * 100)
    : 0;

  const userName = profile?.full_name?.split(' ')[0] || 'You';
  const partnerName = partner?.full_name?.split(' ')[0] || 'Partner';

  // Format date range
  const formatDate = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  const weekRange = `${formatDate(currentWeek.weekStart)} - ${formatDate(currentWeek.weekEnd)}`;

  return (
    <View style={[styles.weeklyCard, isDark && styles.cardDark]}>
      <View style={styles.weeklyHeader}>
        <Text style={[styles.weeklyTitle, isDark && styles.textDark]}>
          This Week
        </Text>
        <Text style={[styles.weeklyRange, isDark && styles.textMutedDark]}>
          {weekRange}
        </Text>
      </View>

      <View style={styles.statsGrid}>
        <View style={[styles.statBox, isDark && styles.statBoxDark]}>
          <Text style={[styles.statNumber, { color: brand.primary }]}>
            {currentWeek.totalCompleted}
          </Text>
          <Text style={[styles.statLabel, isDark && styles.textMutedDark]}>
            Completed
          </Text>
          {weekChange !== 0 && (
            <Text style={[
              styles.statChange,
              { color: weekChange > 0 ? brand.accent : brand.primaryDark }
            ]}>
              {weekChange > 0 ? '+' : ''}{weekChange} vs last week
            </Text>
          )}
        </View>

        <View style={[styles.statBox, isDark && styles.statBoxDark]}>
          <Text style={[styles.statNumber, { color: brand.accent }]}>
            {streak}
          </Text>
          <Text style={[styles.statLabel, isDark && styles.textMutedDark]}>
            Day Streak
          </Text>
          <Text style={[styles.statChange, isDark && styles.textMutedDark]}>
            {streak > 0 ? 'Keep it up!' : 'Start today!'}
          </Text>
        </View>
      </View>

      <View style={[styles.divider, isDark && styles.dividerDark]} />

      <View style={styles.completionBreakdown}>
        <Text style={[styles.breakdownTitle, isDark && styles.textDark]}>
          Completed This Week
        </Text>
        <View style={styles.breakdownRow}>
          <View style={styles.breakdownItem}>
            <View style={[styles.breakdownDot, { backgroundColor: brand.primary }]} />
            <Text style={[styles.breakdownName, isDark && styles.textDark]}>
              {userName}
            </Text>
            <Text style={[styles.breakdownCount, isDark && styles.textMutedDark]}>
              {currentWeek.myCompleted}
            </Text>
          </View>
          <View style={styles.breakdownItem}>
            <View style={[styles.breakdownDot, { backgroundColor: brand.secondary }]} />
            <Text style={[styles.breakdownName, isDark && styles.textDark]}>
              {partnerName}
            </Text>
            <Text style={[styles.breakdownCount, isDark && styles.textMutedDark]}>
              {currentWeek.partnerCompleted}
            </Text>
          </View>
        </View>
      </View>

      {currentWeek.averageCompletionTime && (
        <View style={styles.avgTimeBox}>
          <FontAwesome name="clock-o" size={14} color={isDark ? '#A89888' : '#8A7F76'} />
          <Text style={[styles.avgTimeText, isDark && styles.textMutedDark]}>
            Avg. completion time: {currentWeek.averageCompletionTime}h
          </Text>
        </View>
      )}
    </View>
  );
}

export default function InsightsScreen() {
  const { getEffectiveTheme } = useThemeStore();
  const isDark = getEffectiveTheme() === 'dark';
  const router = useRouter();

  // Progressive disclosure state
  const [showTrends, setShowTrends] = useState(false);
  const [showCategories, setShowCategories] = useState(false);

  const profile = useAuthStore((state) => state.profile);
  const { partner } = usePartnerStore();
  const isLoading = useTaskStore((state) => state.isLoading);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);

  // Real-time analytics from task store
  const getBalancePercentage = useAnalyticsStore((state) => state.getBalancePercentage);
  const getTodayCompletedCount = useAnalyticsStore((state) => state.getTodayCompletedCount);

  // Pre-computed AI insights from insights store
  const {
    snapshots,
    isLoading: insightsLoading,
    fetchSnapshots,
    refreshAnalytics,
    getLatestInsights,
    hasEnoughData,
  } = useInsightsStore();

  const insights = getLatestInsights();
  const hasAIData = hasEnoughData();

  useEffect(() => {
    fetchTasks();
    if (profile?.household_id) {
      fetchSnapshots(30);
    }
  }, [profile?.household_id]);

  const balancePercentage = getBalancePercentage();
  const todayCompleted = getTodayCompletedCount();

  const userName = profile?.full_name?.split(' ')[0] || 'You';
  const partnerName = partner?.full_name?.split(' ')[0] || 'Partner';

  const handleRefresh = async () => {
    fetchTasks();
    await refreshAnalytics();
  };

  const combinedLoading = isLoading || insightsLoading;

  if (!profile?.household_id) {
    return (
      <View style={[styles.container, isDark && styles.containerDark]}>
        <View style={[styles.emptyState, isDark && styles.cardDark]}>
          <Text style={styles.emptyIcon}>📊</Text>
          <Text style={[styles.emptyTitle, isDark && styles.textDark]}>
            No insights yet
          </Text>
          <Text style={[styles.emptyDescription, isDark && styles.textMutedDark]}>
            Create a household and add tasks to see your insights.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={combinedLoading}
            onRefresh={handleRefresh}
            tintColor={brand.primary}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.screenTitle, isDark && styles.textDark]}>
            Insights
          </Text>
          <TouchableOpacity onPress={handleRefresh} disabled={combinedLoading}>
            {combinedLoading ? (
              <ActivityIndicator size="small" color={brand.primary} />
            ) : (
              <FontAwesome name="refresh" size={18} color={isDark ? '#A89888' : '#8A7F76'} />
            )}
          </TouchableOpacity>
        </View>

        {/* AI Insights Section - Show if we have enough data */}
        {hasAIData && (
          <>
            {/* Primary: Burnout Risk Card */}
            <BurnoutRiskCard />

            {/* Top AI Patterns (max 2) */}
            {insights?.patterns?.slice(0, 2).map((pattern, index) => (
              <InsightCard key={`pattern-${index}`} insight={pattern} />
            ))}
          </>
        )}

        {/* Building insights indicator for new users */}
        {!hasAIData && snapshots.length > 0 && (
          <View style={[styles.buildingCard, isDark && styles.cardDark]}>
            <Text style={styles.buildingIcon}>📈</Text>
            <Text style={[styles.buildingTitle, isDark && styles.textDark]}>
              Building your AI insights
            </Text>
            <Text style={[styles.buildingMessage, isDark && styles.textMutedDark]}>
              We have {snapshots.length} day{snapshots.length !== 1 ? 's' : ''} of data.
              AI insights need at least 7 days for meaningful patterns.
            </Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${Math.min((snapshots.length / 7) * 100, 100)}%` }]} />
            </View>
          </View>
        )}

        {/* Collapsible: Trend Charts - only show if we have AI data */}
        {hasAIData && (
          <>
            <TouchableOpacity
              onPress={() => setShowTrends(!showTrends)}
              style={[styles.accordionHeader, isDark && styles.accordionHeaderDark]}
            >
              <View style={styles.accordionLeft}>
                <FontAwesome name="line-chart" size={16} color={brand.primary} />
                <Text style={[styles.accordionTitle, isDark && styles.textDark]}>
                  Trends Over Time
                </Text>
              </View>
              <FontAwesome
                name={showTrends ? 'chevron-up' : 'chevron-down'}
                size={12}
                color={isDark ? '#A89888' : '#8A7F76'}
              />
            </TouchableOpacity>

            {showTrends && (
              <View style={styles.accordionContent}>
                <BalanceTrendChart days={30} height={220} />
              </View>
            )}
          </>
        )}

        {/* Today's Progress */}
        <View style={[styles.todayCard, isDark && styles.cardDark]}>
          <Text style={[styles.todayTitle, isDark && styles.textDark]}>
            Today's Progress
          </Text>
          <View style={styles.todayStats}>
            <View style={styles.todayStat}>
              <Text style={[styles.todayNumber, { color: brand.primary }]}>
                {todayCompleted.my}
              </Text>
              <Text style={[styles.todayLabel, isDark && styles.textMutedDark]}>
                You
              </Text>
            </View>
            <View style={styles.todayDivider} />
            <View style={styles.todayStat}>
              <Text style={[styles.todayNumber, { color: brand.secondary }]}>
                {todayCompleted.partner}
              </Text>
              <Text style={[styles.todayLabel, isDark && styles.textMutedDark]}>
                {partnerName}
              </Text>
            </View>
            <View style={styles.todayDivider} />
            <View style={styles.todayStat}>
              <Text style={[styles.todayNumber, { color: brand.accent }]}>
                {todayCompleted.my + todayCompleted.partner}
              </Text>
              <Text style={[styles.todayLabel, isDark && styles.textMutedDark]}>
                Total
              </Text>
            </View>
          </View>
        </View>

        {/* Balance Meter */}
        <BalanceMeter percentage={balancePercentage} />

        {/* Weekly Stats */}
        <WeeklyStatsCard />

        {/* Collapsible: Category Deep-Dives */}
        <TouchableOpacity
          onPress={() => setShowCategories(!showCategories)}
          style={[styles.accordionHeader, isDark && styles.accordionHeaderDark]}
        >
          <View style={styles.accordionLeft}>
            <FontAwesome name="tags" size={16} color={brand.primary} />
            <Text style={[styles.accordionTitle, isDark && styles.textDark]}>
              Category Breakdown
            </Text>
          </View>
          <FontAwesome
            name={showCategories ? 'chevron-up' : 'chevron-down'}
            size={12}
            color={isDark ? '#A89888' : '#8A7F76'}
          />
        </TouchableOpacity>

        {showCategories && (
          <View style={styles.accordionContent}>
            {hasAIData ? (
              // Show AI-powered CategoryDeepDive with trends
              CATEGORIES.map(category => (
                <CategoryDeepDive key={category} category={category} />
              ))
            ) : (
              // Show message when not enough data for category trends
              <View style={[styles.noDataCard, isDark && styles.cardDark]}>
                <Text style={[styles.noDataText, isDark && styles.textMutedDark]}>
                  Category trends will appear after 7 days of activity.
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, isDark && styles.textMutedDark]}>
            {hasAIData
              ? 'AI insights updated daily - Pull to refresh'
              : 'Basic stats shown - AI insights coming soon'}
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF8F5',
  },
  containerDark: {
    backgroundColor: '#2A1F1A',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#3D3229',
  },
  // Building insights card
  buildingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
  },
  buildingIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  buildingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3D3229',
    marginBottom: 8,
  },
  buildingMessage: {
    fontSize: 14,
    color: '#8A7F76',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 12,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#E8E0D9',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: brand.primary,
    borderRadius: 4,
  },
  // Accordion styles
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  accordionHeaderDark: {
    backgroundColor: '#3D2E25',
  },
  accordionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  accordionTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#3D3229',
  },
  accordionContent: {
    marginTop: 12,
  },
  // No data card
  noDataCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  noDataText: {
    fontSize: 14,
    color: '#8A7F76',
    textAlign: 'center',
  },
  // Footer
  footer: {
    marginTop: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#8A7F76',
  },
  // Today's Progress Card
  todayCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  todayTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3D3229',
    marginBottom: 16,
  },
  todayStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  todayStat: {
    alignItems: 'center',
    flex: 1,
  },
  todayNumber: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  todayLabel: {
    fontSize: 14,
    color: '#8A7F76',
    marginTop: 4,
  },
  todayDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#B8AFA9',
  },
  // Balance Card
  balanceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardDark: {
    backgroundColor: '#3D2E25',
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  balanceTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3D3229',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  meterContainer: {
    marginBottom: 12,
  },
  meterBar: {
    height: 12,
    backgroundColor: '#6B8CAE',
    borderRadius: 6,
    overflow: 'hidden',
    flexDirection: 'row',
    position: 'relative',
  },
  meterBarDark: {
    backgroundColor: '#4A6B8A',
  },
  meterFill: {
    height: '100%',
    backgroundColor: '#C75B39',
  },
  meterCenter: {
    position: 'absolute',
    left: '50%',
    top: -2,
    bottom: -2,
    width: 2,
    backgroundColor: '#3D3229',
    marginLeft: -1,
  },
  meterLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  meterLabel: {
    fontSize: 12,
    color: '#8A7F76',
  },
  balanceHint: {
    fontSize: 13,
    color: '#8A7F76',
    textAlign: 'center',
    lineHeight: 18,
  },
  // Weekly Stats Card
  weeklyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  weeklyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  weeklyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3D3229',
  },
  weeklyRange: {
    fontSize: 13,
    color: '#8A7F76',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#F5EEEB',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  statBoxDark: {
    backgroundColor: '#2D1F17',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 13,
    color: '#8A7F76',
    marginTop: 4,
  },
  statChange: {
    fontSize: 11,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#B8AFA9',
    marginVertical: 16,
  },
  dividerDark: {
    backgroundColor: '#5A483D',
  },
  completionBreakdown: {
    marginBottom: 8,
  },
  breakdownTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3D3229',
    marginBottom: 12,
  },
  breakdownRow: {
    flexDirection: 'row',
    gap: 16,
  },
  breakdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  breakdownDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  breakdownName: {
    fontSize: 14,
    color: '#3D3229',
    flex: 1,
  },
  breakdownCount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8A7F76',
  },
  avgTimeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    gap: 6,
  },
  avgTimeText: {
    fontSize: 12,
    color: '#8A7F76',
  },
  // Empty State
  emptyState: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#3D3229',
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#8A7F76',
    textAlign: 'center',
    lineHeight: 20,
  },
  // Dark mode text
  textDark: {
    color: '#FDF8F5',
  },
  textMutedDark: {
    color: '#A89888',
  },
});
