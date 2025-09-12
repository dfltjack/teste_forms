import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY_LAST_EMPLOYEE_ = "@last_employee";

export async function saveLastEmployee(emp) {
    await AsyncStorage.setItem(KEY_LAST_EMPLOYEE_, JSON.stringify(emp));
}

export async function getLastEmployee() {
    const s = await AsyncStorage.getItem(KEY_LAST_EMPLOYEE_);
    return s ? JSON.parse(s) : null;
}