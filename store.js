const demoAccount = {
    'SO001': {password: '1234', role:'student'},
    'SO002': {password: '1234', role:'student'},
    'GSO2_CSE': {password: '1234', role:'coordinator'},
    'DEPTHEAD': {password: '1234', role:'depthead'}
};

const redirectByRole = (navigation, role) => {
    const routeMap = {
        'student': 'StudentDashboard',
        'coordinator': 'CoordDashboard',
        'depthead': 'DeptHeadDashboard'
    };
    const targetScreen = routeMap[role];
    if (targetScreen) {
        navigation.reset({ index: 0, routes: [{ name: targetScreen }] });
    } else {
        alert('Unknown role. Please contact support.');
    }
}

const login = (username, password) => {
    if (demoAccount[username] && demoAccount[username].password === password) {
        return { success: true, role: demoAccount[username].role };
    }
    return { success: false };
};

export { login, redirectByRole };
