"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Edit, LogOut, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ProfileModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  language: "en" | "hi"
}

export function ProfileModal({ open, onOpenChange, language }: ProfileModalProps) {
  const { toast } = useToast()
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const [profile, setProfile] = useState({
    name: "राज पटेल",
    email: "raj.patel@example.com",
    phone: "+91 98765 43210",
    location: "गुजरात, भारत",
    farmSize: "25 एकड़",
    cropType: "कपास, गेहूं",
  })

  const validateProfile = () => {
    if (!profile.name.trim()) {
      toast({
        title: language === "hi" ? "त्रुटि" : "Error",
        description: language === "hi" ? "नाम आवश्यक है" : "Name is required",
        variant: "destructive",
      })
      return false
    }
    if (!profile.email.trim() || !profile.email.includes("@")) {
      toast({
        title: language === "hi" ? "त्रुटि" : "Error",
        description: language === "hi" ? "वैध ईमेल आवश्यक है" : "Valid email is required",
        variant: "destructive",
      })
      return false
    }
    return true
  }

  const handleSave = async () => {
    if (!validateProfile()) return

    try {
      setIsSaving(true)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: language === "hi" ? "प्रोफाइल अपडेट हुई" : "Profile Updated",
        description:
          language === "hi" ? "आपकी प्रोफाइल सफलतापूर्वक अपडेट हो गई" : "Your profile has been updated successfully",
      })
      setIsEditing(false)
    } catch (error) {
      toast({
        title: language === "hi" ? "त्रुटि" : "Error",
        description: language === "hi" ? "प्रोफाइल अपडेट नहीं हो सकी" : "Failed to update profile",
        variant: "destructive",
      })
      console.error("Failed to save profile:", error)
    } finally {
      setIsSaving(false)
    }
  }

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800))

      toast({
        title: language === "hi" ? "लॉग आउट हो गए" : "Logged Out",
        description: language === "hi" ? "आप सफलतापूर्वक लॉग आउट हो गए हैं" : "You have been logged out successfully",
      })
      onOpenChange(false)
    } catch (error) {
      toast({
        title: language === "hi" ? "त्रुटि" : "Error",
        description: language === "hi" ? "लॉग आउट नहीं हो सके" : "Failed to log out",
        variant: "destructive",
      })
      console.error("Failed to logout:", error)
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            {language === "hi" ? "प्रोफाइल" : "Profile"}
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="profile">{language === "hi" ? "प्रोफाइल" : "Profile"}</TabsTrigger>
            <TabsTrigger value="login">{language === "hi" ? "लॉगिन" : "Login"}</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
              <Avatar className="h-16 w-16">
                <AvatarImage src="/placeholder.svg?height=64&width=64" />
                <AvatarFallback className="text-lg">RP</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold">{profile.name}</h3>
                <p className="text-sm text-muted-foreground">{profile.email}</p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditing(!isEditing)}
                  className="mt-2 h-8"
                  disabled={isSaving}
                  aria-label={language === "hi" ? "प्रोफाइल संपादित करें" : "Edit profile"}
                >
                  <Edit className="h-3 w-3 mr-1" />
                  {language === "hi" ? "संपादित करें" : "Edit"}
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs text-muted-foreground">{language === "hi" ? "नाम" : "Name"}</Label>
                  {isEditing ? (
                    <Input
                      value={profile.name}
                      onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))}
                      className="mt-1"
                      required
                      aria-label={language === "hi" ? "नाम" : "Name"}
                      disabled={isSaving}
                    />
                  ) : (
                    <p className="text-sm mt-1">{profile.name}</p>
                  )}
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">{language === "hi" ? "फोन" : "Phone"}</Label>
                  {isEditing ? (
                    <Input
                      value={profile.phone}
                      onChange={(e) => setProfile((prev) => ({ ...prev, phone: e.target.value }))}
                      className="mt-1"
                      type="tel"
                      aria-label={language === "hi" ? "फोन नंबर" : "Phone number"}
                      disabled={isSaving}
                    />
                  ) : (
                    <p className="text-sm mt-1">{profile.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <Label className="text-xs text-muted-foreground">{language === "hi" ? "स्थान" : "Location"}</Label>
                {isEditing ? (
                  <Input
                    value={profile.location}
                    onChange={(e) => setProfile((prev) => ({ ...prev, location: e.target.value }))}
                    className="mt-1"
                    aria-label={language === "hi" ? "स्थान" : "Location"}
                    disabled={isSaving}
                  />
                ) : (
                  <p className="text-sm mt-1">{profile.location}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs text-muted-foreground">
                    {language === "hi" ? "खेत का आकार" : "Farm Size"}
                  </Label>
                  {isEditing ? (
                    <Input
                      value={profile.farmSize}
                      onChange={(e) => setProfile((prev) => ({ ...prev, farmSize: e.target.value }))}
                      className="mt-1"
                      aria-label={language === "hi" ? "खेत का आकार" : "Farm size"}
                      disabled={isSaving}
                    />
                  ) : (
                    <p className="text-sm mt-1">{profile.farmSize}</p>
                  )}
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">
                    {language === "hi" ? "फसल का प्रकार" : "Crop Type"}
                  </Label>
                  {isEditing ? (
                    <Input
                      value={profile.cropType}
                      onChange={(e) => setProfile((prev) => ({ ...prev, cropType: e.target.value }))}
                      className="mt-1"
                      aria-label={language === "hi" ? "फसल का प्रकार" : "Crop type"}
                      disabled={isSaving}
                    />
                  ) : (
                    <p className="text-sm mt-1">{profile.cropType}</p>
                  )}
                </div>
              </div>
            </div>

            {isEditing && (
              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button variant="outline" onClick={() => setIsEditing(false)} disabled={isSaving}>
                  {language === "hi" ? "रद्द करें" : "Cancel"}
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={isSaving}
                  aria-label={language === "hi" ? "प्रोफाइल सहेजें" : "Save profile"}
                >
                  {isSaving && <Loader2 className="h-3 w-3 mr-1 animate-spin" />}
                  {language === "hi" ? "सहेजें" : "Save"}
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="login" className="space-y-4">
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{language === "hi" ? "लॉग इन हैं" : "Currently Logged In"}</h3>
              <p className="text-sm text-muted-foreground mb-6">
                {language === "hi" ? "राज पटेल के रूप में लॉग इन हैं" : "Logged in as Raj Patel"}
              </p>
              <Button
                variant="destructive"
                onClick={handleLogout}
                className="w-full"
                disabled={isLoggingOut}
                aria-label={language === "hi" ? "लॉग आउट करें" : "Log out"}
              >
                {isLoggingOut ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <LogOut className="h-4 w-4 mr-2" />}
                {language === "hi" ? "लॉग आउट" : "Log Out"}
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
