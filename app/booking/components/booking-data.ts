export const timeSlots = ["08:00", "09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"]

export type Therapist = {
  id: number
  name: string
  specialty: string
  experience: string
  rating: string
}

export const therapists: Therapist[] = [
  {
    id: 1,
    name: "Dr. Ahmad Wijaya, S.Ft",
    specialty: "Sports Physiotherapy",
    experience: "8 tahun",
    rating: "4.9",
  },
  {
    id: 2,
    name: "Dr. Siti Nurhaliza, S.Ft",
    specialty: "Orthopedic Physiotherapy",
    experience: "6 tahun",
    rating: "4.8",
  },
  {
    id: 3,
    name: "Dr. Budi Santoso, S.Ft",
    specialty: "Neurological Physiotherapy",
    experience: "10 tahun",
    rating: "4.9",
  },
]
