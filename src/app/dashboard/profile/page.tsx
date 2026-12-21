import PasswordChangeCard from "@/components/dashboard/profile/PasswordChangeCard"
import ProfileHeader from "@/components/dashboard/profile/ProfileHeader"
import ProfileInfoCard from "@/components/dashboard/profile/ProfileInfoCard"

const MyProfile = () => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      {/*رأس الصفحة */}
      <ProfileHeader />

      {/* شبكة لتقسيم النماذج بشكل احترافي ومتجاوب */}
      <div className="grid grid-cols-1 gap-6">
        <ProfileInfoCard />
        <PasswordChangeCard />
      </div>
    </div>
  )
}

export default MyProfile