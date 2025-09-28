"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Droplets, AlertTriangle, BarChart3, Info, Phone, MapPin } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard-header"
import { NavigationSidebar } from "@/components/navigation-sidebar"
import { LiveMetrics } from "@/components/live-metrics"
import { WeatherPanel } from "@/components/weather-panel"
import { FarmLayout } from "@/components/farm-layout"
import { ControlPanel } from "@/components/control-panel"
import { WaterResourcesSection } from "@/components/water-resources-section"
import { useIoTData } from "@/hooks/use-iot-data"
import { useToast } from "@/hooks/use-toast"

export default function AgroSmartDashboard() {
  const [activeSection, setActiveSection] = useState("home")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const { data, isIrrigating, startIrrigation, stopIrrigation, emergencyStop } = useIoTData()
  const { toast } = useToast()

  // Notification state
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "warning",
      title: language === "hi" ? "मिट्टी की नमी कम" : "Low Soil Moisture",
      message: language === "hi" ? "क्षेत्र A में मिट्टी की नमी 25% से कम है" : "Soil moisture in Zone A is below 25%",
      time: "2 min ago",
      read: false,
    },
    {
      id: 2,
      type: "success",
      title: language === "hi" ? "सिंचाई पूर्ण" : "Irrigation Complete",
      message: language === "hi" ? "क्षेत्र B में सिंचाई सफलतापूर्वक पूर्ण" : "Zone B irrigation completed successfully",
      time: "15 min ago",
      read: false,
    },
    {
      id: 3,
      type: "info",
      title: language === "hi" ? "मौसम अपडेट" : "Weather Update",
      message: language === "hi" ? "आज दोपहर बारिश की संभावना" : "Rain expected this afternoon",
      time: "1 hour ago",
      read: true,
    },
    {
      id: 4,
      type: "warning",
      title: language === "hi" ? "सेंसर ऑफलाइन" : "Sensor Offline",
      message: language === "hi" ? "तापमान सेंसर #3 ऑफलाइन है" : "Temperature sensor #3 is offline",
      time: "2 hours ago",
      read: true,
    },
  ])

  const unreadCount = notifications.filter((n) => !n.read).length

  // Notification handlers
  const markAsRead = async (id: number) => {
    try {
      setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)))
      await new Promise((resolve) => setTimeout(resolve, 300))
    } catch (error) {
      toast({
        title: language === "hi" ? "त्रुटि" : "Error",
        description: language === "hi" ? "सूचना अपडेट नहीं हो सकी" : "Failed to update notification",
        variant: "destructive",
      })
      console.error("Failed to mark notification as read:", error)
    }
  }

  const markAllAsRead = async () => {
    try {
      setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })))
      await new Promise((resolve) => setTimeout(resolve, 500))
      toast({
        title: language === "hi" ? "सफल" : "Success",
        description: language === "hi" ? "सभी सूचनाएं पढ़ी गईं" : "All notifications marked as read",
      })
    } catch (error) {
      toast({
        title: language === "hi" ? "त्रुटि" : "Error",
        description: language === "hi" ? "सूचनाएं अपडेट नहीं हो सकीं" : "Failed to update notifications",
        variant: "destructive",
      })
      console.error("Failed to mark all notifications as read:", error)
    }
  }

  const translations = {
    en: {
      smartIrrigation: "Smart Irrigation for Sustainable Farming",
      monitorSoil:
        "Monitor soil moisture, control irrigation systems, and optimize water usage with our advanced IoT platform. Increase crop yields while conserving water resources.",
      exploreDashboard: "Explore Dashboard",
      tryDemo: "Try Demo",
      waterSaved: "Water Saved",
      liveDashboardOverview: "Live Dashboard Overview",
      realTimeMonitoring:
        "Real-time monitoring of your irrigation systems, soil conditions, weather patterns, and water usage insights.",
      aboutAgroSmart: "About AgroSmart",
      leadingFuture: "Leading the future of sustainable agriculture through innovative IoT solutions.",
      smartIrrigationDesc:
        "Automated irrigation systems that respond to real-time soil moisture data, weather conditions, and crop requirements.",
      dataAnalytics: "Data Analytics",
      dataAnalyticsDesc:
        "Comprehensive analytics and insights to optimize water usage, improve crop yields, and reduce operational costs.",
      alertSystem: "Alert System",
      alertSystemDesc:
        "Proactive monitoring and instant notifications for system issues, weather alerts, and maintenance requirements.",
      getInTouch: "Get in Touch",
      readyTransform: "Ready to transform your farming operations? Contact our team for a personalized consultation.",
      phone: "Phone",
      email: "Email",
      location: "Location",
      scheduleConsultation: "Schedule Consultation",
      features: "Features",
      support: "Support",
      contact: "Contact",
      documentation: "Documentation",
      apiReference: "API Reference",
      communityForum: "Community Forum",
      contactSupport: "Contact Support",
      allRightsReserved: "All rights reserved.",
    },
    hi: {
      smartIrrigation: "टिकाऊ खेती के लिए स्मार्ट सिंचाई",
      monitorSoil:
        "हमारे उन्नत IoT प्लेटफॉर्म के साथ मिट्टी की नमी की निगरानी करें, सिंचाई प्रणालियों को नियंत्रित करें, और पानी के उपयोग को अनुकूलित करें। जल संसाधनों का संरक्षण करते हुए फसल की पैदावार बढ़ाएं।",
      exploreDashboard: "डैशबोर्ड देखें",
      tryDemo: "डेमो आज़माएं",
      waterSaved: "पानी की बचत",
      liveDashboardOverview: "लाइव डैशबोर्ड अवलोकन",
      realTimeMonitoring:
        "आपकी सिंचाई प्रणालियों, मिट्टी की स्थिति, मौसम के पैटर्न और पानी के उपयोग की अंतर्दृष्टि की वास्तविक समय निगरानी।",
      aboutAgroSmart: "AgroSmart के बारे में",
      leadingFuture: "नवाचार IoT समाधानों के माध्यम से टिकाऊ कृषि के भविष्य का नेतृत्व।",
      smartIrrigationDesc:
        "स्वचालित सिंचाई प्रणालियां जो वास्तविक समय मिट्टी की नमी डेटा, मौसम की स्थिति और फसल की आवश्यकताओं का जवाब देती हैं।",
      dataAnalytics: "डेटा विश्लेषण",
      dataAnalyticsDesc:
        "पानी के उपयोग को अनुकूलित करने, फसल की पैदावार में सुधार करने और परिचालन लागत को कम करने के लिए व्यापक विश्लेषण और अंतर्दृष्टि।",
      alertSystem: "अलर्ट सिस्टम",
      alertSystemDesc: "सिस्टम मुद्दों, मौसम अलर्ट और रखरखाव आवश्यकताओं के लिए सक्रिय निगरानी और तत्काल सूचनाएं।",
      getInTouch: "संपर्क में रहें",
      readyTransform: "अपने खेती के संचालन को बदलने के लिए तैयार हैं? व्यक्तिगत परामर्श के लिए हमारी टीम से संपर्क करें।",
      phone: "फोन",
      email: "ईमेल",
      location: "स्थान",
      scheduleConsultation: "परामर्श निर्धारित करें",
      features: "सुविधाएं",
      support: "सहायता",
      contact: "संपर्क",
      documentation: "प्रलेखन",
      apiReference: "API संदर्भ",
      communityForum: "समुदाय मंच",
      contactSupport: "सहायता संपर्क",
      allRightsReserved: "सभी अधिकार सुरक्षित।",
    },
  }

  const t = translations[language as keyof typeof translations] || translations.en

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setSidebarOpen(false)
  }

  const handleExploreClick = () => {
    scrollToSection("dashboard")
    toast({
      title: language === "hi" ? "डैशबोर्ड खोला गया" : "Dashboard Opened",
      description: language === "hi" ? "लाइव डैशबोर्ड अनुभाग पर जा रहे हैं" : "Navigating to live dashboard section",
    })
  }

  const handleTryDemo = () => {
    toast({
      title: language === "hi" ? "डेमो मोड सक्रिय" : "Demo Mode Activated",
      description:
        language === "hi"
          ? "प्रदर्शन उद्देश्यों के लिए नमूना डेटा लोड किया गया है"
          : "Sample data has been loaded for demonstration purposes",
    })
    scrollToSection("dashboard")
  }

  const handleManualIrrigation = () => {
    if (isIrrigating) {
      stopIrrigation()
      toast({
        title: language === "hi" ? "सिंचाई बंद" : "Irrigation Stopped",
        description: language === "hi" ? "मैनुअल सिंचाई बंद कर दी गई है" : "Manual irrigation has been stopped",
      })
    } else {
      startIrrigation()
      toast({
        title: language === "hi" ? "सिंचाई शुरू" : "Irrigation Started",
        description: language === "hi" ? "मैनुअल सिंचाई अब सक्रिय है" : "Manual irrigation is now active",
      })
    }
  }

  const handleEmergencyStop = () => {
    emergencyStop()
    toast({
      title: language === "hi" ? "आपातकालीन स्टॉप सक्रिय" : "Emergency Stop Activated",
      description:
        language === "hi"
          ? "सभी सिंचाई प्रणालियों को तुरंत बंद कर दिया गया है"
          : "All irrigation systems have been immediately stopped",
      variant: "destructive",
    })
  }

  const handleScheduleConsultation = () => {
    toast({
      title: language === "hi" ? "परामर्श अनुरोध" : "Consultation Request",
      description: language === "hi" ? "हमारी टीम जल्द ही आपसे संपर्क करेगी" : "Our team will contact you shortly",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <DashboardHeader
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        onNavigate={scrollToSection}
        activeSection={activeSection}
        language={language}
        onLanguageChange={setLanguage}
        unreadCount={unreadCount}
        notifications={notifications}
        onMarkAsRead={markAsRead}
        onMarkAllAsRead={markAllAsRead}
      />

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <NavigationSidebar
        isOpen={sidebarOpen}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onClose={() => setSidebarOpen(false)}
        language={language}
        onLanguageChange={setLanguage}
      />

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Hero Section */}
        <section id="home" className="relative bg-primary text-primary-foreground py-12 lg:py-20 px-4 lg:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div>
                <h1 className="text-3xl lg:text-6xl font-bold mb-4 lg:mb-6 text-balance">{t.smartIrrigation}</h1>
                <p className="text-lg lg:text-xl mb-6 lg:mb-8 text-primary-foreground/90 text-pretty">
                  {t.monitorSoil}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    variant="secondary"
                    onClick={handleExploreClick}
                    className="text-base lg:text-lg px-6 lg:px-8"
                  >
                    {t.exploreDashboard}
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={handleTryDemo}
                    className="text-base lg:text-lg px-6 lg:px-8 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                  >
                    {t.tryDemo}
                  </Button>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/aerial-view-of-smart-irrigation-system-on-green-fa.jpg"
                  alt="Smart irrigation system overview"
                  className="rounded-lg shadow-2xl w-full h-auto"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-gray-800">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    37% {t.waterSaved}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Dashboard Overview */}
        <section id="dashboard" className="py-12 lg:py-16 px-4 lg:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8 lg:mb-12">
              <h2 className="text-2xl lg:text-4xl font-bold mb-4">{t.liveDashboardOverview}</h2>
              <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">{t.realTimeMonitoring}</p>
            </div>

            {/* Live Metrics */}
            <LiveMetrics data={data} />

            <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 mt-6 lg:mt-8">
              <div className="lg:col-span-1">
                <WeatherPanel language={language} />
              </div>

              {/* Farm Layout */}
              <div className="lg:col-span-2">
                <FarmLayout data={data} isIrrigating={isIrrigating} />
              </div>
            </div>
          </div>
        </section>

        {/* Water Resources Section */}
        <section id="water-resources" className="py-12 lg:py-16 px-4 lg:px-6">
          <div className="max-w-7xl mx-auto">
            <WaterResourcesSection />
          </div>
        </section>

        {/* Government Schemes Section */}
        <section id="govt-schemes" className="py-12 lg:py-16 px-4 lg:px-6">
          <div className="max-w-7xl mx-auto">
            {/* Content for Government Schemes will go here */}
          </div>
        </section>

        {/* Control Panel Section */}
        <section id="control" className="py-12 lg:py-16 px-4 lg:px-6 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <ControlPanel
              data={data}
              isIrrigating={isIrrigating}
              onManualIrrigation={handleManualIrrigation}
              onEmergencyStop={handleEmergencyStop}
            />
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-12 lg:py-16 px-4 lg:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8 lg:mb-12">
              <h2 className="text-2xl lg:text-4xl font-bold mb-4">{t.aboutAgroSmart}</h2>
              <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">{t.leadingFuture}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Droplets className="h-5 w-5 text-primary" />
                    {t.smartIrrigation}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{t.smartIrrigationDesc}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    {t.dataAnalytics}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{t.dataAnalyticsDesc}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-primary" />
                    {t.alertSystem}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{t.alertSystemDesc}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-12 lg:py-16 px-4 lg:px-6 bg-muted/30">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl lg:text-4xl font-bold mb-4">{t.getInTouch}</h2>
            <p className="text-lg lg:text-xl text-muted-foreground mb-8">{t.readyTransform}</p>

            <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-8">
              <Card>
                <CardContent className="p-6 text-center">
                  <Phone className="h-8 w-8 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">{t.phone}</h3>
                  <p className="text-muted-foreground">+1 (555) 123-4567</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <Info className="h-8 w-8 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">{t.email}</h3>
                  <p className="text-muted-foreground">support@agrosmart.com</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <MapPin className="h-8 w-8 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">{t.location}</h3>
                  <p className="text-muted-foreground">San Francisco, CA</p>
                </CardContent>
              </Card>
            </div>

            <Button size="lg" className="px-8" onClick={handleScheduleConsultation}>
              {t.scheduleConsultation}
            </Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-card border-t py-8 lg:py-12 px-4 lg:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
              <div className="col-span-2 md:col-span-1">
                <h3 className="font-bold text-lg mb-4 text-primary">AgroSmart</h3>
                <p className="text-muted-foreground text-sm">
                  Advanced IoT solutions for sustainable agriculture and smart farming.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">{t.features}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Smart Irrigation</li>
                  <li>Soil Monitoring</li>
                  <li>Weather Integration</li>
                  <li>Analytics Dashboard</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">{t.support}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>{t.documentation}</li>
                  <li>{t.apiReference}</li>
                  <li>{t.communityForum}</li>
                  <li>{t.contactSupport}</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">{t.contact}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>support@agrosmart.com</li>
                  <li>+1 (555) 123-4567</li>
                  <li>San Francisco, CA</li>
                </ul>
              </div>
            </div>
            <Separator className="my-6 lg:my-8" />
            <div className="text-center text-sm text-muted-foreground">
              <p>&copy; 2024 AgroSmart. {t.allRightsReserved}</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
