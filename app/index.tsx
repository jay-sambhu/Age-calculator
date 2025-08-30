import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Platform,
  Alert,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import NepaliDatePicker from '@/components/NepaliDatePicker';
import {
  NepaliDate,
  nepaliToEnglish,
  englishToNepali,
  formatNepaliDate,
  getCurrentNepaliDate,
} from '@/constants/nepaliCalendar';

interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
}

type CalendarType = 'english' | 'nepali';

export default function AgeCalculatorScreen() {
  const [dateOfBirth, setDateOfBirth] = useState<Date | null>(null);
  const [nepaliDateOfBirth, setNepaliDateOfBirth] = useState<NepaliDate | null>(null);
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
  const [showNepaliDatePicker, setShowNepaliDatePicker] = useState<boolean>(false);
  const [calendarType, setCalendarType] = useState<CalendarType>('english');
  const [age, setAge] = useState<AgeResult | null>(null);


  const calculateAge = (birthDate: Date): AgeResult => {
    const today = new Date();
    const birth = new Date(birthDate);

    if (birth > today) {
      Alert.alert('Invalid Date', 'Date of birth cannot be in the future!');
      return {
        years: 0,
        months: 0,
        days: 0,
        totalDays: 0,
        totalHours: 0,
        totalMinutes: 0,
        totalSeconds: 0,
      };
    }

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    const totalMilliseconds = today.getTime() - birth.getTime();
    const totalDays = Math.floor(totalMilliseconds / (1000 * 60 * 60 * 24));
    const totalHours = Math.floor(totalMilliseconds / (1000 * 60 * 60));
    const totalMinutes = Math.floor(totalMilliseconds / (1000 * 60));
    const totalSeconds = Math.floor(totalMilliseconds / 1000);

    return {
      years,
      months,
      days,
      totalDays,
      totalHours,
      totalMinutes,
      totalSeconds,
    };
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    
    if (selectedDate) {
      setDateOfBirth(selectedDate);
      setNepaliDateOfBirth(englishToNepali(selectedDate));
      const calculatedAge = calculateAge(selectedDate);
      setAge(calculatedAge);
    }
  };

  const onNepaliDateSelect = (nepaliDate: NepaliDate) => {
    setNepaliDateOfBirth(nepaliDate);
    const englishDate = nepaliToEnglish(nepaliDate);
    setDateOfBirth(englishDate);
    const calculatedAge = calculateAge(englishDate);
    setAge(calculatedAge);
  };

  const switchCalendarType = (type: CalendarType) => {
    setCalendarType(type);
    // Reset selections when switching
    if (type === 'english') {
      setShowNepaliDatePicker(false);
    } else {
      setShowDatePicker(false);
    }
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatNumber = (num: number): string => {
    return num.toLocaleString();
  };

  const getNextBirthday = (): { date: Date; daysUntil: number } | null => {
    if (!dateOfBirth) return null;
    
    const today = new Date();
    const currentYear = today.getFullYear();
    let nextBirthday = new Date(currentYear, dateOfBirth.getMonth(), dateOfBirth.getDate());
    
    if (nextBirthday < today) {
      nextBirthday = new Date(currentYear + 1, dateOfBirth.getMonth(), dateOfBirth.getDate());
    }
    
    const daysUntil = Math.ceil((nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    return { date: nextBirthday, daysUntil };
  };

  // Update every second for live counter
  useEffect(() => {
    const interval = setInterval(() => {
      if (dateOfBirth) {
        const updatedAge = calculateAge(dateOfBirth);
        setAge(updatedAge);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [dateOfBirth]);

  const nextBirthday = getNextBirthday();

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>🎂 Age Calculator</Text>
            <Text style={styles.subtitle}>Discover your journey through time</Text>
            <Text style={styles.subtitle}>🇳🇵 English & Nepali Calendar Support</Text>
          </View>

          {/* Calendar Type Selector */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardIcon}>🌍</Text>
              <Text style={styles.cardTitle}>Calendar Type</Text>
            </View>
            
            <View style={styles.calendarTypeContainer}>
              <TouchableOpacity
                style={[
                  styles.calendarTypeButton,
                  calendarType === 'english' && styles.activeCalendarType,
                ]}
                onPress={() => switchCalendarType('english')}
                activeOpacity={0.8}
              >
                <Text style={[
                  styles.calendarTypeText,
                  calendarType === 'english' && styles.activeCalendarTypeText,
                ]}>English (AD)</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.calendarTypeButton,
                  calendarType === 'nepali' && styles.activeCalendarType,
                ]}
                onPress={() => switchCalendarType('nepali')}
                activeOpacity={0.8}
              >
                <Text style={[
                  styles.calendarTypeText,
                  calendarType === 'nepali' && styles.activeCalendarTypeText,
                ]}>Nepali (BS)</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Date Selection Card */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardIcon}>📅</Text>
              <Text style={styles.cardTitle}>
                Date of Birth ({calendarType === 'english' ? 'AD' : 'BS'})
              </Text>
            </View>
            
            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => {
                if (calendarType === 'english') {
                  setShowDatePicker(true);
                } else {
                  setShowNepaliDatePicker(true);
                }
              }}
              activeOpacity={0.8}
            >
              <Text style={styles.dateButtonText}>
                {calendarType === 'english'
                  ? (dateOfBirth ? formatDate(dateOfBirth) : 'Select your date of birth')
                  : (nepaliDateOfBirth ? formatNepaliDate(nepaliDateOfBirth, true) : 'Select your date of birth')
                }
              </Text>
            </TouchableOpacity>

            {/* Show both dates when available */}
            {dateOfBirth && nepaliDateOfBirth && (
              <View style={styles.dateConversionContainer}>
                <Text style={styles.dateConversionLabel}>📅 Date Conversion:</Text>
                <Text style={styles.dateConversionText}>
                  🌍 English (AD): {formatDate(dateOfBirth)}
                </Text>
                <Text style={styles.dateConversionText}>
                  🇳🇵 Nepali (BS): {formatNepaliDate(nepaliDateOfBirth, true)}
                </Text>
                <View style={styles.disclaimerContainer}>
                  <Text style={styles.disclaimerText}>
                    ✅ Note: Date conversion uses verified reference points for improved accuracy. Minor variations (±1 day) may occur due to historical calendar adjustments.
                  </Text>
                </View>
              </View>
            )}

            {showDatePicker && (
              <DateTimePicker
                value={dateOfBirth || new Date()}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={onDateChange}
                maximumDate={new Date()}
                minimumDate={new Date(1900, 0, 1)}
              />
            )}
          </View>

          {/* Nepali Date Picker Modal */}
          <NepaliDatePicker
            visible={showNepaliDatePicker}
            onClose={() => setShowNepaliDatePicker(false)}
            onDateSelect={onNepaliDateSelect}
            initialDate={nepaliDateOfBirth || getCurrentNepaliDate()}
          />

          {/* Age Results */}
          {age && dateOfBirth && (
            <>
              {/* Main Age Display */}
              <View style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardIcon}>⏰</Text>
                  <Text style={styles.cardTitle}>Your Age</Text>
                </View>
                
                <View style={styles.ageDisplay}>
                  <View style={styles.ageItem}>
                    <Text style={styles.ageNumber}>{age.years}</Text>
                    <Text style={styles.ageLabel}>Years</Text>
                  </View>
                  <View style={styles.ageItem}>
                    <Text style={styles.ageNumber}>{age.months}</Text>
                    <Text style={styles.ageLabel}>Months</Text>
                  </View>
                  <View style={styles.ageItem}>
                    <Text style={styles.ageNumber}>{age.days}</Text>
                    <Text style={styles.ageLabel}>Days</Text>
                  </View>
                </View>
              </View>

              {/* Next Birthday */}
              {nextBirthday && (
                <View style={styles.birthdayCard}>
                  <View style={styles.cardHeader}>
                    <Text style={styles.cardIcon}>❤️</Text>
                    <Text style={[styles.cardTitle, { color: '#ff6b6b' }]}>Next Birthday</Text>
                  </View>
                  <Text style={styles.birthdayDate}>
                    {formatDate(nextBirthday.date)}
                  </Text>
                  <Text style={styles.birthdayCountdown}>
                    {nextBirthday.daysUntil === 0 ? "🎉 Today is your birthday!" : 
                     nextBirthday.daysUntil === 1 ? "🎂 Tomorrow is your birthday!" :
                     `🎈 ${nextBirthday.daysUntil} days to go`}
                  </Text>
                </View>
              )}

              {/* Life Statistics */}
              <View style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardIcon}>📊</Text>
                  <Text style={styles.cardTitle}>Life Statistics</Text>
                </View>
                
                <View style={styles.statGrid}>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{formatNumber(age.totalDays)}</Text>
                    <Text style={styles.statLabel}>Days</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{formatNumber(age.totalHours)}</Text>
                    <Text style={styles.statLabel}>Hours</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{formatNumber(age.totalMinutes)}</Text>
                    <Text style={styles.statLabel}>Minutes</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{formatNumber(age.totalSeconds)}</Text>
                    <Text style={styles.statLabel}>Seconds</Text>
                  </View>
                </View>
              </View>
            </>
          )}

          {/* Instructions */}
          {!dateOfBirth && (
            <View style={styles.instructionsCard}>
              <Text style={styles.instructionsText}>
                ✨ Choose your preferred calendar type and tap the button above to select your date of birth. Discover your exact age with live updates!
              </Text>
              <Text style={styles.instructionsSubText}>
                📝 Note: The app supports both English (Gregorian) and Nepali (Bikram Sambat) calendars with automatic bidirectional conversion.
              </Text>
              <Text style={styles.instructionsSubText}>
                🔄 When you select an English date, it automatically shows the corresponding Nepali date, and vice versa.
              </Text>
            </View>
          )}

          {/* App Info Footer */}
          <View style={styles.footerCard}>
            <Text style={styles.footerTitle}>🎂 Age Calculator Pro</Text>
            <Text style={styles.footerText}>
              Dual Calendar Support • Live Age Updates • Precise Calculations
            </Text>
            <Text style={styles.footerSubText}>
              Supporting both English (Gregorian) and Nepali (Bikram Sambat) calendar systems
            </Text>
            <Text style={styles.versionText}>Version 1.0.0</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2ff',
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
    backgroundColor: '#667eea',
    borderRadius: 20,
    padding: 24,
    marginHorizontal: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.9,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  birthdayCard: {
    backgroundColor: '#fff5f5',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#ffe0e0',
    shadowColor: '#ff6b6b',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginLeft: 12,
  },
  dateButton: {
    backgroundColor: '#f8f9ff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: '#667eea',
    borderStyle: 'dashed',
  },
  dateButtonText: {
    fontSize: 16,
    color: '#667eea',
    textAlign: 'center',
    fontWeight: '600',
  },
  ageDisplay: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
  },
  ageItem: {
    alignItems: 'center',
  },
  ageNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#667eea',
  },
  ageLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
    fontWeight: '600',
  },
  birthdayDate: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  birthdayCountdown: {
    fontSize: 16,
    color: '#ff6b6b',
    textAlign: 'center',
    fontWeight: '500',
  },
  statGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '48%',
    backgroundColor: '#f8f9ff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  instructionsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    marginTop: 20,
    borderWidth: 2,
    borderColor: '#667eea',
    borderStyle: 'dashed',
  },
  instructionsText: {
    fontSize: 16,
    color: '#667eea',
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '500',
    marginBottom: 12,
  },
  instructionsSubText: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    lineHeight: 20,
    fontWeight: '400',
  },
  calendarTypeContainer: {
    flexDirection: 'row',
    backgroundColor: '#f8f9ff',
    borderRadius: 12,
    padding: 4,
  },
  calendarTypeButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeCalendarType: {
    backgroundColor: '#667eea',
  },
  calendarTypeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#667eea',
  },
  activeCalendarTypeText: {
    color: '#ffffff',
  },
  dateConversionContainer: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#f0f8ff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0f0ff',
  },
  dateConversionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  dateConversionText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
    fontWeight: '500',
  },
  disclaimerContainer: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#fff3cd',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ffeaa7',
  },
  disclaimerText: {
    fontSize: 12,
    color: '#856404',
    textAlign: 'center',
    lineHeight: 16,
    fontWeight: '500',
  },
  footerCard: {
    backgroundColor: '#667eea',
    borderRadius: 16,
    padding: 24,
    marginTop: 20,
    alignItems: 'center',
  },
  footerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  footerText: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.9,
    textAlign: 'center',
    marginBottom: 6,
    fontWeight: '500',
  },
  footerSubText: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.8,
    textAlign: 'center',
    marginBottom: 8,
  },
  versionText: {
    fontSize: 11,
    color: '#ffffff',
    opacity: 0.7,
    fontWeight: '400',
  },
});