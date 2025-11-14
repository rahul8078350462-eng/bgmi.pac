function FindProxyForURL(url, host) {
    // Always use direct connection for BGMI and all apps
    return "DIRECT";
}
