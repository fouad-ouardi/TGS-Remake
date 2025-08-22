import ThemeToggle from '@/components/ThemeToggle'
import { StarBackground } from '@/components/StarBackground'
import Navbar from '@/components/Navbar'

function Home() {
  return (
    <div className='min-h-dvh bg-background text-foreground overflow-x-hidden'>
      {/* Theme Toggle */}
        <ThemeToggle />
      { /* Background Effects */ }
        <StarBackground />
      { /* Navbar */}
        <Navbar />
      { /* Main Content */ }

      { /* Footer */ }
    </div>
  )
}

export default Home