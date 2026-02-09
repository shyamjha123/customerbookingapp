import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    Dimensions,
    Platform,
    ScrollView,
    Share,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const { width, height } = Dimensions.get('window');

const Valetscreen = () => {
    const [numDrivers, setNumDrivers] = useState(1);
    const [hasSupervisor, setHasSupervisor] = useState(false);
    const [uniformSelected, setUniformSelected] = useState(true);
    const [selectedDate, setSelectedDate] = useState(1);
    const [isNight, setIsNight] = useState(false);
      const [selectedPlace, setSelectedPlace] = useState('OTHERS');

    const basePricePerDriver = 500;
    const basePackage = basePricePerDriver * numDrivers;
    const overtime = isNight ? 100 * numDrivers : 0;
    const uniform = uniformSelected ? 100 * numDrivers : 0;
    const supervisor = hasSupervisor ? 700 : 0;
    const total = basePackage + overtime + uniform + supervisor;

    const shareOnWhatsApp = async () => {
        try {
            await Share.share({
                message: `Booking Valet Parking for ${numDrivers} drivers. Total: ₹${total}`,
            });
        } catch (error) {
            console.error(error);
        }
    };

    const renderDateButtons = () => {
        const dates = Array.from({ length: 12 }, (_, i) => i + 1);

        return (
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.dateContainer}
                contentContainerStyle={styles.dateContentContainer}
            >
                {dates.map((date) => (
                    <TouchableOpacity
                        key={date}
                        style={[
                            styles.dateButton,
                            selectedDate === date && styles.dateButtonSelected
                        ]}
                        onPress={() => setSelectedDate(date)}
                    >
                        <Text style={[
                            styles.dateText,
                            selectedDate === date && styles.dateTextSelected
                        ]}>
                            {date}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        );
    };

    const renderParkingPlaces = () => {
        const places = ['MALL', 'HOTEL', 'SHOPPING', 'EVENT', 'OTHERS'];

        return (
            <View style={styles.placesContainer}>
                {places.map((place) => (
                    <TouchableOpacity
                        key={place}
                        style={[
                            styles.placeButton,
                            place === 'MALL' && styles.placeButtonSelected
                        ]}
                    >
                        <Text style={[
                            styles.placeText,
                            place === 'MALL' && styles.placeTextSelected
                        ]}>
                            {place}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        );
    };

    const incrementDrivers = () => {
        if (numDrivers < 20) {
            const newCount = numDrivers + 1;
            setNumDrivers(newCount);
            if (newCount >= 10) {
                setHasSupervisor(true);
            }
        }
    };

    const decrementDrivers = () => {
        if (numDrivers > 1) {
            const newCount = numDrivers - 1;
            setNumDrivers(newCount);
            if (newCount < 10) {
                setHasSupervisor(false);
            }
        }
    };

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >
            {/* Header REMOVED - Navigation me already hai */}

            {/* Pickup Location - Directly start with subtitle */}
            <View style={styles.section}>
                <Text style={styles.subtitle}>Valet Parking Booking</Text>
                <Text style={styles.description}>Quick booking for Mall / Hotel / Event</Text>

                <View style={styles.sectionSpacer} />

                <Text style={styles.sectionTitle}>Pickup Location</Text>

                <TouchableOpacity style={styles.currentLocationButton}>
                    <Ionicons name="location" size={18} color="#3b82f6" />
                    <Text style={styles.currentLocationText}>Use Current Location</Text>
                </TouchableOpacity>

                <View style={styles.inputContainer}>
                    <Ionicons name="search" size={18} color="#64748b" style={styles.inputIcon} />
                    <TextInput
                        style={styles.input}
                        placeholder="Enter pickup point / gate / landmark"
                        placeholderTextColor="#64748b"
                    />
                </View>
            </View>

            {/* Parking Place */}
            {/* Parking Place (Screenshot Style) */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Parking Place</Text>

                {/* Pills */}
                <View style={styles.parkingPills}>
                    {['MALL', 'HOTEL', 'SHOPPING', 'EVENT', 'OTHERS'].map((item) => (
                        <TouchableOpacity
                            key={item}
                            onPress={() => setSelectedPlace(item)}
                            style={[
                                styles.parkingPill,
                                selectedPlace === item && styles.parkingPillActive,
                            ]}
                            activeOpacity={0.7}
                        >
                            <Text
                                style={[
                                    styles.parkingPillText,
                                    selectedPlace === item && styles.parkingPillTextActive,
                                ]}
                            >
                                {item}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Input with Icon */}
                <View style={styles.parkingInputBox}>
                    <Ionicons name="car-outline" size={18} color="#64748b" />
                    <TextInput
                        placeholder="Enter parking location"
                        placeholderTextColor="#94a3b8"
                        style={styles.parkingInput}
                    />
                </View>
            </View>


            {/* Drivers Required */}
            {/* Drivers Required (Screenshot Style) */}
            <View style={styles.section}>
                <View style={styles.driverCard}>
                    {/* Top Row */}
                    <View style={styles.driverTopRow}>
                        <View>
                            <Text style={styles.driverTitle}>Drivers Required</Text>
                            <Text style={styles.driverSubText}>
                                10+ Drivers means Supervisor mandatory
                            </Text>
                        </View>

                        <View style={styles.counterBox}>
                            <TouchableOpacity onPress={decrementDrivers} style={styles.counterBtn}>
                                <Ionicons name="remove" size={16} color="#fff" />
                            </TouchableOpacity>

                            <Text style={styles.counterValue}>{numDrivers}</Text>

                            <TouchableOpacity onPress={incrementDrivers} style={styles.counterBtn}>
                                <Ionicons name="add" size={16} color="#fff" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Supervisor Fee */}
                    <View style={styles.supervisorRow}>
                        <Text style={styles.supervisorFeeText}>Supervisor Fee:</Text>
                        <Text style={styles.supervisorFeeAmount}>₹700</Text>
                    </View>

                    {/* Supervisor Added */}
                    {hasSupervisor && (
                        <View style={styles.supervisorAddedRow}>
                            <View style={styles.supervisorLeft}>
                                <Ionicons name="checkmark-circle" size={18} color="#22c55e" />
                                <Text style={styles.supervisorAddedText}>
                                    Supervisor Added ₹700
                                </Text>
                            </View>
                            <Text style={styles.supervisorAddedAmount}>₹700</Text>
                        </View>
                    )}
                </View>
            </View>


            {/* Dress Code */}
            {/* Dress Code (Screenshot Style) */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Dress Code</Text>

                <View style={styles.dressCard}>

                    {/* Uniform + Shoes */}
                    <TouchableOpacity
                        style={styles.dressRow}
                        onPress={() => setUniformSelected(true)}
                        activeOpacity={0.7}
                    >
                        <View style={styles.dressLeft}>
                            <View style={styles.radioOuter}>
                                {uniformSelected && <View style={styles.radioInner} />}
                            </View>
                            <Text style={styles.dressText}>Uniform + Shoes</Text>
                        </View>

                        <Text style={styles.dressPriceRight}>₹100</Text>
                    </TouchableOpacity>

                    {/* Divider */}
                    <View style={styles.dressDivider} />

                    {/* Without Uniform */}
                    <TouchableOpacity
                        style={styles.dressRow}
                        onPress={() => setUniformSelected(false)}
                        activeOpacity={0.7}
                    >
                        <View style={styles.dressLeft}>
                            <View style={styles.radioOuter}>
                                {!uniformSelected && <View style={styles.radioInner} />}
                            </View>
                            <Text style={styles.dressText}>Without Uniform</Text>
                        </View>

                        <Text style={styles.dressSubPrice}>₹100 / driver</Text>
                    </TouchableOpacity>

                </View>
            </View>


            {/* Date */}
       {/* Date */}
<View style={styles.section}>
    <Text style={styles.sectionTitle}>Date</Text>
    
    {/* Horizontal Scrollable Date Boxes */}
    <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.dateScrollContainer}
        contentContainerStyle={styles.dateScrollContent}
    >
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((date) => (
            <TouchableOpacity
                key={date}
                style={[
                    styles.dateBox,
                    selectedDate === date && styles.dateBoxSelected
                ]}
                onPress={() => setSelectedDate(date)}
            >
                <Text style={[
                    styles.dateBoxText,
                    selectedDate === date && styles.dateBoxTextSelected
                ]}>
                    {date}
                </Text>
            </TouchableOpacity>
        ))}
    </ScrollView>

    {/* Time Slot - Night Checkbox */}
    <View style={styles.timeContainer}>
        <Text style={styles.timeLabel}>Time Slot</Text>
        
        <TouchableOpacity
            style={styles.timeBox}
            onPress={() => setIsNight(!isNight)}
            activeOpacity={0.7}
        >
            <View style={styles.timeLeft}>
                <View style={[
                    styles.timeCheckbox,
                    isNight && styles.timeCheckboxChecked
                ]}>
                    {isNight && <Ionicons name="checkmark" size={14} color="#020617" />}
                </View>
                <Text style={styles.timeText}>Night (10PM - 5AM)</Text>
            </View>
            
            <View style={styles.timeRight}>
                <Text style={styles.timePrice}>₹100 extra</Text>
                <Text style={styles.timeInfo}>(if applicable)</Text>
            </View>
        </TouchableOpacity>
    </View>
</View>

            {/* Price Summary */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Price Summary</Text>

                <View style={styles.priceSummaryContainer}>
                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Base Package:</Text>
                        <Text style={styles.priceValue}>₹{basePackage}</Text>
                    </View>

                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Drivers:</Text>
                        <View style={styles.priceDetail}>
                            <Text style={styles.priceDetailText}>{numDrivers} x ₹{basePricePerDriver}</Text>
                        </View>
                    </View>

                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Uniform:</Text>
                        <View style={styles.priceDetail}>
                            <Text style={styles.priceDetailText}>{numDrivers} x ₹100</Text>
                        </View>
                    </View>

                    {hasSupervisor && (
                        <View style={styles.priceRow}>
                            <Text style={styles.priceLabel}>Supervisor:</Text>
                            <Text style={styles.priceValue}>₹700</Text>
                        </View>
                    )}

                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Overtime:</Text>
                        <Text style={styles.priceValue}>₹{overtime}</Text>
                    </View>

                    <View style={[styles.priceRow, styles.totalRow]}>
                        <Text style={styles.totalLabel}>Total:</Text>
                        <Text style={styles.totalValue}>₹{total}</Text>
                    </View>
                </View>
            </View>

            {/* Book Button */}
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.bookButton}>
                    <Text style={styles.bookButtonText}>Book Valet Parking</Text>
                    
                </TouchableOpacity>

                {/* Share Button */}
                <TouchableOpacity style={styles.shareButton} onPress={shareOnWhatsApp}>
                    <Ionicons name="logo-whatsapp" size={22} color="#25D366" />
                    <Text style={styles.shareButtonText}>Share on WhatsApp</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.bottomSpace} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#020617',
    },
    section: {
        padding: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#1e293b',
    },
    sectionSpacer: {
        height: 10,
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#3b82f6',
        marginBottom: 2,
    },
    description: {
        fontSize: 13,
        color: '#94a3b8',
        marginBottom: 12,
    },
    sectionHeader: {
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#f8fafc',
        marginBottom: 4,
    },
    infoTextSmall: {
        fontSize: 12,
        color: '#94a3b8',
        fontStyle: 'italic',
    },
    currentLocationButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1e293b',
        padding: 10,
        borderRadius: 8,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#334155',
    },
    currentLocationText: {
        color: '#3b82f6',
        marginLeft: 8,
        fontSize: 14,
        fontWeight: '500',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1e293b',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 2,
        borderWidth: 1,
        borderColor: '#334155',
    },
    inputIcon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        color: '#f8fafc',
        fontSize: 14,
        paddingVertical: 10,
    },
    placesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 12,
        gap: 6,
    },
    placeButton: {
        backgroundColor: '#1e293b',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#334155',
    },
    placeButtonSelected: {
        backgroundColor: '#3b82f6',
        borderColor: '#3b82f6',
    },
    placeText: {
        color: '#f8fafc',
        fontSize: 12,
        fontWeight: '500',
    },
    placeTextSelected: {
        color: '#020617',
        fontWeight: '600',
    },
    driversContainer: {
        marginBottom: 12,
    },
    driversControl: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1e293b',
        borderRadius: 10,
        padding: 6,
        marginBottom: 6,
        borderWidth: 1,
        borderColor: '#334155',
    },
    driverButton: {
        backgroundColor: '#0f172a',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    driverButtonText: {
        color: '#f8fafc',
        fontSize: 22,
        fontWeight: 'bold',
    },
    driverCount: {
        alignItems: 'center',
        marginHorizontal: 20,
    },
    driverCountText: {
        color: '#f8fafc',
        fontSize: 32,
        fontWeight: 'bold',
    },
    driverLabel: {
        color: '#94a3b8',
        fontSize: 12,
    },
    supervisorContainer: {
        backgroundColor: '#1e293b',
        padding: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#334155',
    },
    supervisorInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
        paddingBottom: 6,
        borderBottomWidth: 1,
        borderBottomColor: '#334155',
    },
    supervisorLabel: {
        color: '#94a3b8',
        fontSize: 13,
    },
    supervisorFee: {
        color: '#f8fafc',
        fontSize: 13,
        fontWeight: '500',
    },
    supervisorToggleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    supervisorToggle: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    supervisorSwitch: {
        transform: Platform.OS === 'ios' ? [{ scale: 0.8 }] : [{ scale: 0.9 }],
    },
    supervisorText: {
        color: '#f8fafc',
        fontSize: 14,
        marginLeft: 6,
        fontWeight: '500',
    },
    supervisorFeeAdded: {
        color: '#10b981',
        fontSize: 15,
        fontWeight: 'bold',
    },
    dressOptionsContainer: {
        gap: 8,
    },
    dressOption: {
        backgroundColor: '#1e293b',
        padding: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#334155',
    },
    dressOptionSelected: {
        borderColor: '#3b82f6',
        backgroundColor: '#1e3a8a20',
    },
    dressOptionContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radioContainer: {
        marginRight: 10,
    },
    radioOuter: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#64748b',
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioSelected: {
        borderColor: '#3b82f6',
    },
    radioInner: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#3b82f6',
    },
    dressTextContainer: {
        flex: 1,
    },
    dressText: {
        color: '#f8fafc',
        fontSize: 14,
        marginBottom: 2,
    },
    dressTextSelected: {
        fontWeight: '600',
    },
    dressPrice: {
        color: '#94a3b8',
        fontSize: 13,
    },
    dressPriceHighlight: {
        color: '#f8fafc',
        fontSize: 13,
        fontWeight: '500',
    },
    dateContainer: {
        marginBottom: 12,
    },
    dateContentContainer: {
        paddingRight: 16,
    },
    dateButton: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: '#1e293b',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
        borderWidth: 1,
        borderColor: '#334155',
    },
    dateButtonSelected: {
        backgroundColor: '#3b82f6',
        borderColor: '#3b82f6',
    },
    dateText: {
        color: '#f8fafc',
        fontSize: 16,
        fontWeight: '600',
    },
    dateTextSelected: {
        color: '#020617',
    },
    nightContainer: {
        backgroundColor: '#1e293b',
        padding: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#334155',
    },
    nightToggle: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: '#64748b',
        marginRight: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxChecked: {
        backgroundColor: '#3b82f6',
        borderColor: '#3b82f6',
    },
    nightText: {
        color: '#f8fafc',
        fontSize: 14,
        flex: 1,
        lineHeight: 18,
    },
    priceSummaryContainer: {
        backgroundColor: '#1e293b',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#334155',
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 6,
        borderBottomWidth: 1,
        borderBottomColor: '#334155',
    },
    priceLabel: {
        color: '#94a3b8',
        fontSize: 14,
    },
    priceValue: {
        color: '#f8fafc',
        fontSize: 14,
        fontWeight: '500',
    },
    priceDetail: {
        alignItems: 'flex-end',
    },
    priceDetailText: {
        color: '#cbd5e1',
        fontSize: 12,
    },
    totalRow: {
        marginTop: 4,
        paddingTop: 8,
        borderTopWidth: 2,
        borderTopColor: '#3b82f6',
        borderBottomWidth: 0,
        paddingVertical: 8,
    },
    totalLabel: {
        color: '#f8fafc',
        fontSize: 16,
        fontWeight: 'bold',
    },
    totalValue: {
        color: '#3b82f6',
        fontSize: 18,
        fontWeight: 'bold',
    },
    buttonContainer: {
        padding: 16,
        gap: 12,
    },
    bookButton: {
        backgroundColor: '#3b82f6',
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    bookButtonText: {
        color: '#f8fafc',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 2,
    },
    bookButtonHindi: {
        color: '#f8fafc',
        fontSize: 12,
        opacity: 0.9,
    },
    shareButton: {
        flexDirection: 'row',
        backgroundColor: '#1e293b',
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#25D366',
    },
    shareButtonText: {
        color: '#f8fafc',
        fontSize: 15,
        fontWeight: '600',
        marginLeft: 8,
    },
    bottomSpace: {
        height: 30,
    },
    driverCard: {
        backgroundColor: '#0f172a',
        borderRadius: 10,
        padding: 12,
        borderWidth: 1,
        borderColor: '#1e293b',
    },

    driverTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },

    driverTitle: {
        color: '#f8fafc',
        fontSize: 15,
        fontWeight: '600',
    },

    driverSubText: {
        color: '#94a3b8',
        fontSize: 12,
        marginTop: 2,
    },

    counterBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#020617',
        borderRadius: 8,
        paddingHorizontal: 6,
    },

    counterBtn: {
        padding: 6,
    },

    counterValue: {
        color: '#f8fafc',
        fontSize: 14,
        fontWeight: '600',
        marginHorizontal: 8,
    },

    supervisorRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 6,
    },

    supervisorFeeText: {
        color: '#94a3b8',
        fontSize: 13,
    },

    supervisorFeeAmount: {
        color: '#f8fafc',
        fontSize: 13,
        fontWeight: '500',
    },

    supervisorAddedRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
        backgroundColor: '#020617',
        padding: 8,
        borderRadius: 8,
    },

    supervisorLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },

    supervisorAddedText: {
        color: '#22c55e',
        fontSize: 13,
        fontWeight: '500',
    },

    supervisorAddedAmount: {
        color: '#f8fafc',
        fontSize: 14,
        fontWeight: '600',
    },
    dressCard: {
        backgroundColor: '#0f172a',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#1e293b',
        overflow: 'hidden',
    },

    dressRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingVertical: 10,
    },

    dressLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },

    radioOuter: {
        width: 18,
        height: 18,
        borderRadius: 9,
        borderWidth: 2,
        borderColor: '#2563eb',
        justifyContent: 'center',
        alignItems: 'center',
    },

    radioInner: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#2563eb',
    },

    dressText: {
        fontSize: 14,
        color: '#94a3b8',
        fontWeight: '500',
    },

    dressPriceRight: {
        fontSize: 14,
        color: '#2563eb',
        fontWeight: '600',
    },

    dressSubPrice: {
        fontSize: 13,
        color: '#22c55e',
        fontWeight: '500',
    },

    dressDivider: {
        height: 1,
        backgroundColor: '#1e293b',
    },
    parkingPills: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 10,
    },

    parkingPill: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
        backgroundColor: '#334155',
    },

    parkingPillActive: {
        backgroundColor: '#2563eb',
    },

    parkingPillText: {
        fontSize: 12,
        fontWeight: '500',
        color: '#f8fafc',
    },

    parkingPillTextActive: {
        color: '#f8fafc',
    },

    parkingInputBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#ffffff',
        borderRadius: 6,
        paddingHorizontal: 10,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: '#e5e7eb',
    },

    parkingInput: {
        flex: 1,
        fontSize: 14,
        color: '#020617',
    },
       dateScrollContainer: {
        marginBottom: 12,
    },
    dateScrollContent: {
        flexDirection: 'row',
        paddingRight: 16,
        gap: 8,
    },
    dateBox: {
        width: 42,
        height: 42,
        backgroundColor: '#1e293b',
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#334155',
    },
    dateBoxSelected: {
        backgroundColor: '#3b82f6',
        borderColor: '#3b82f6',
    },
    dateBoxText: {
        color: '#f8fafc',
        fontSize: 14,
        fontWeight: '600',
    },
    dateBoxTextSelected: {
        color: '#020617',
    },
    timeContainer: {
        backgroundColor: '#1e293b',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#334155',
    },
    timeLabel: {
        color: '#94a3b8',
        fontSize: 12,
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    timeBox: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 4,
    },
    timeLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    timeCheckbox: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: '#64748b',
        justifyContent: 'center',
        alignItems: 'center',
    },
    timeCheckboxChecked: {
        backgroundColor: '#3b82f6',
        borderColor: '#3b82f6',
    },
    timeText: {
        color: '#f8fafc',
        fontSize: 14,
        fontWeight: '500',
    },
    timeRight: {
        alignItems: 'flex-end',
    },
    timePrice: {
        color: '#f8fafc',
        fontSize: 13,
        fontWeight: '600',
    },
    timeInfo: {
        color: '#94a3b8',
        fontSize: 11,
        marginTop: 1,
    },


});

export default Valetscreen;