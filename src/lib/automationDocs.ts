// Content for /automation/docs.

export const HUB_URL = "https://<ACCESS_KEY>@<your-workspace>.automation.bugasura.io/api/wd/hub";

export const capabilities: { platform: string; rows: [string, string][] }[] = [
  {
    platform: "Android",
    rows: [
      ["platformName", "Android"],
      ["appium:automationName", "UiAutomator2"],
      ["bugasura:device", "your device id"],
      ["appium:noReset", "true"],
      ["appium:ignoreHiddenApiPolicyError", "true"],
      ["appium:appPackage / appActivity", "your app (optional)"],
    ],
  },
  {
    platform: "iOS",
    rows: [
      ["platformName", "iOS"],
      ["appium:automationName", "XCUITest"],
      ["bugasura:device", "ios:<udid>"],
      ["appium:bundleId", "your app (optional)"],
    ],
  },
  {
    platform: "Samsung TV (Tizen)",
    rows: [
      ["bugasura:device", "tizen:<DEVICE_ID>"],
      ["appium:rcOnly", "true — remote-control mode (keys, app launch)"],
      ["appium:appPackage", "your installed dev app (for full DOM automation)"],
    ],
  },
  {
    platform: "LG TV (webOS)",
    rows: [
      ["bugasura:device", "webos:<DEVICE_ID>"],
      ["appium:appId", "the app on the TV to launch (required)"],
      ["appium:remoteOnly", "true — remote-control mode (no chromedriver)"],
    ],
  },
];

export const examples: { title: string; code: string }[] = [
  {
    title: "Android — Appium (Python)",
    code: `from appium import webdriver
from appium.options.android import UiAutomator2Options

opts = UiAutomator2Options()
opts.platform_name = "Android"
opts.automation_name = "UiAutomator2"
opts.set_capability("bugasura:device", "<DEVICE_ID>")   # from your dashboard
opts.app_package = "com.android.settings"
opts.app_activity = ".Settings"
opts.no_reset = True
opts.set_capability("ignoreHiddenApiPolicyError", True)

driver = webdriver.Remote(
    "${HUB_URL}",
    options=opts,
)
print(driver.current_package)
driver.quit()`,
  },
  {
    title: "iOS — Appium (Python)",
    code: `from appium import webdriver
from appium.options.ios import XCUITestOptions

opts = XCUITestOptions()
opts.platform_name = "iOS"
opts.automation_name = "XCUITest"
opts.set_capability("bugasura:device", "ios:<DEVICE_ID>")   # from your dashboard
opts.bundle_id = "com.apple.Preferences"

driver = webdriver.Remote(
    "${HUB_URL}",
    options=opts,
)
print(len(driver.page_source))
driver.quit()`,
  },
  {
    title: "Any WebDriver language (Java)",
    code: `DesiredCapabilities caps = new DesiredCapabilities();
caps.setCapability("platformName", "Android");
caps.setCapability("appium:automationName", "UiAutomator2");
caps.setCapability("bugasura:device", "<DEVICE_ID>");
caps.setCapability("appium:noReset", true);
caps.setCapability("appium:ignoreHiddenApiPolicyError", true);

WebDriver driver = new RemoteWebDriver(
    new URL("${HUB_URL}"), caps);`,
  },
  {
    title: "Smart TVs — Samsung, LG, Android/Fire TV (Java)",
    code: `// Samsung / LG / Android TV — same Java code, only the device id changes.
DesiredCapabilities caps = new DesiredCapabilities();
caps.setCapability("bugasura:device", "tizen:<DEVICE_ID>");   // or webos:<DEVICE_ID>
// Samsung: remote-control mode (navigate, launch apps, assert via keys)
caps.setCapability("appium:rcOnly", true);
// LG: the app on the TV to launch (required by the webOS driver)
// caps.setCapability("appium:appId", "<YOUR_APP_ID>");
// caps.setCapability("appium:remoteOnly", true);

WebDriver driver = new RemoteWebDriver(new URL("${HUB_URL}"), caps);
// driver.executeScript(...) / press keys / assert — then:
driver.quit();`,
  },
];

export const parallelExample = `// One test, run on EVERY device in parallel (TestNG data-provider).
public class DeviceMatrix {
    static final String HUB =
        "${HUB_URL}";

    @DataProvider(name = "devices", parallel = true)
    public Object[][] devices() {
        return new Object[][] {
            { "<ANDROID_DEVICE_ID>" },   // phone
            { "ios:<IOS_UDID>" },        // iPhone
            { "<ANDROID_TV_ID>" },       // Android / Fire TV
            { "tizen:<DEVICE_ID>" },     // Samsung TV
            { "webos:<DEVICE_ID>" },     // LG TV
            // add every device id you want to run on…
        };
    }

    @Test(dataProvider = "devices")
    public void runOnDevice(String deviceId) throws Exception {
        var caps = new DesiredCapabilities();
        caps.setCapability("bugasura:device", deviceId);   // OS auto-detected by the hub
        var driver = new RemoteWebDriver(new URL(HUB), caps);
        try {
            // ... your existing test steps (unchanged) ...
        } finally {
            driver.quit();
        }
    }
}`;

export const stacks: [string, string, string][] = [
  ["Playwright", "TypeScript", "Web · mobile web"],
  ["Selenium · TestNG", "Java", "Web · mobile web"],
  ["Appium · TestNG", "Java", "Android · iOS · TV"],
  ["Appium · pytest", "Python", "Android · iOS · TV"],
  ["Jetpack Compose UI Test", "Kotlin", "Native Android · Android TV"],
  ["XCUITest", "Swift", "Native iOS · tvOS"],
  ["RestAssured", "Java", "API"],
  ["Cucumber", "Gherkin + step defs", "Any lane"],
];
