import { Heart, Users } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Progress } from './ui/progress'

interface CauseCardProps {
  id: string
  name: string
  image: string
  goal: number
  current: number
  donors: number
  description: string
}

const CauseCard = ({ name, image, goal, current, donors, description }: CauseCardProps) => {
  const percentage = Math.min((current / goal) * 100, 100)

  return (
    <Card className="group hover:scale-105 transition-all duration-300 hover:shadow-neon-cyan">
      <div className="relative h-48 overflow-hidden rounded-t-lg">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <CardTitle className="text-xl mb-2">{name}</CardTitle>
        </div>
      </div>

      <CardContent className="pt-6">
        <p className="text-white/70 text-sm mb-4 line-clamp-2">{description}</p>

        {/* Progress */}
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-white/60">Progreso</span>
            <span className="neon-text font-semibold">{percentage.toFixed(0)}%</span>
          </div>
          <Progress value={percentage} className="h-2" />
          <div className="flex justify-between text-xs text-white/50">
            <span>${current.toLocaleString()}</span>
            <span>Meta: ${goal.toLocaleString()}</span>
          </div>
        </div>

        {/* Donors count */}
        <div className="flex items-center gap-2 text-white/60 text-sm">
          <Users className="h-4 w-4" />
          <span>{donors} donantes</span>
        </div>
      </CardContent>

      <CardFooter>
        <Button
          variant="neon"
          className="w-full group"
          onClick={() => {
            document.getElementById('donacion')?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          <Heart className="mr-2 h-4 w-4 group-hover:fill-neon-cyan transition-all" />
          Apoyar causa
        </Button>
      </CardFooter>
    </Card>
  )
}

export default CauseCard
