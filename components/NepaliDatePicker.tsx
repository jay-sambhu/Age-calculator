import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import {
  NepaliDate,
  NEPALI_MONTHS_EN,
  getDaysInNepaliMonth,
  getNepaliYearRange,
  getCurrentNepaliDate,
  isValidNepaliDate,
} from '@/constants/nepaliCalendar';

interface NepaliDatePickerProps {
  visible: boolean;
  onClose: () => void;
  onDateSelect: (date: NepaliDate) => void;
  initialDate?: NepaliDate;
}

const { width } = Dimensions.get('window');

export default function NepaliDatePicker({
  visible,
  onClose,
  onDateSelect,
  initialDate,
}: NepaliDatePickerProps) {
  const currentNepali = getCurrentNepaliDate();
  const [selectedYear, setSelectedYear] = useState<number>(
    initialDate?.year || currentNepali.year
  );
  const [selectedMonth, setSelectedMonth] = useState<number>(
    initialDate?.month || currentNepali.month
  );
  const [selectedDay, setSelectedDay] = useState<number>(
    initialDate?.day || currentNepali.day
  );

  const years = getNepaliYearRange();
  const months = NEPALI_MONTHS_EN.map((name, index) => ({
    name,
    value: index + 1,
  }));

  // Get days for selected month and year
  const getDaysArray = (): number[] => {
    const daysInMonth = getDaysInNepaliMonth(selectedYear, selectedMonth);
    return Array.from({ length: daysInMonth }, (_, i) => i + 1);
  };

  const days = getDaysArray();

  // Adjust day if it's invalid for the selected month
  useEffect(() => {
    const maxDays = getDaysInNepaliMonth(selectedYear, selectedMonth);
    if (selectedDay > maxDays) {
      setSelectedDay(maxDays);
    }
  }, [selectedYear, selectedMonth, selectedDay]);

  const handleConfirm = () => {
    if (isValidNepaliDate(selectedYear, selectedMonth, selectedDay)) {
      onDateSelect({
        year: selectedYear,
        month: selectedMonth,
        day: selectedDay,
      });
      onClose();
    }
  };

  const PickerColumn = ({
    data,
    selectedValue,
    onValueChange,
    renderItem,
  }: {
    data: any[];
    selectedValue: any;
    onValueChange: (value: any) => void;
    renderItem: (item: any, isSelected: boolean) => React.ReactNode;
  }) => (
    <View style={styles.pickerColumn}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {data.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.pickerItem,
              selectedValue === item && styles.selectedPickerItem,
            ]}
            onPress={() => onValueChange(item)}
            activeOpacity={0.7}
          >
            {renderItem(item, selectedValue === item)}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>🗓️ Select Nepali Date</Text>
            <Text style={styles.headerSubtitle}>Bikram Sambat Calendar</Text>
          </View>

          {/* Date Pickers */}
          <View style={styles.pickersContainer}>
            {/* Year Picker */}
            <PickerColumn
              data={years}
              selectedValue={selectedYear}
              onValueChange={setSelectedYear}
              renderItem={(year: number, isSelected: boolean) => (
                <Text style={[styles.pickerText, isSelected && styles.selectedPickerText]}>
                  {year}
                </Text>
              )}
            />

            {/* Month Picker */}
            <PickerColumn
              data={months}
              selectedValue={months.find(m => m.value === selectedMonth)}
              onValueChange={(month: { name: string; value: number }) => setSelectedMonth(month.value)}
              renderItem={(month: { name: string; value: number }, isSelected: boolean) => (
                <Text style={[styles.pickerText, isSelected && styles.selectedPickerText]}>
                  {month.name}
                </Text>
              )}
            />

            {/* Day Picker */}
            <PickerColumn
              data={days}
              selectedValue={selectedDay}
              onValueChange={setSelectedDay}
              renderItem={(day: number, isSelected: boolean) => (
                <Text style={[styles.pickerText, isSelected && styles.selectedPickerText]}>
                  {day}
                </Text>
              )}
            />
          </View>

          {/* Selected Date Display */}
          <View style={styles.selectedDateContainer}>
            <Text style={styles.selectedDateLabel}>Selected Date:</Text>
            <Text style={styles.selectedDateText}>
              {selectedDay} {NEPALI_MONTHS_EN[selectedMonth - 1]}, {selectedYear} BS
            </Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={onClose}
              activeOpacity={0.8}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.button, styles.confirmButton]}
              onPress={handleConfirm}
              activeOpacity={0.8}
            >
              <Text style={styles.confirmButtonText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    width: width * 0.9,
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 15,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  pickersContainer: {
    flexDirection: 'row',
    height: 200,
    marginBottom: 20,
  },
  pickerColumn: {
    flex: 1,
    marginHorizontal: 4,
  },
  scrollContent: {
    paddingVertical: 80,
  },
  pickerItem: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderRadius: 8,
    marginVertical: 2,
  },
  selectedPickerItem: {
    backgroundColor: '#667eea',
  },
  pickerText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  selectedPickerText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  selectedDateContainer: {
    backgroundColor: '#f8f9ff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#667eea',
  },
  selectedDateLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
    fontWeight: '500',
  },
  selectedDateText: {
    fontSize: 18,
    color: '#667eea',
    fontWeight: 'bold',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  confirmButton: {
    backgroundColor: '#667eea',
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  confirmButtonText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '600',
  },
});