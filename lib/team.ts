import { z } from "zod"
import teamData from "@/data/team.json"

// Team member schema
const TeamMemberSchema = z.object({
  name: z.string(),
  title: z.string(),
  bio: z.string(),
  image: z.string(),
})

const TeamDataSchema = z.object({
  team: z.array(TeamMemberSchema),
})

export type TeamMember = z.infer<typeof TeamMemberSchema>

/**
 * Get all team members from data/team.json
 * Validates with Zod
 */
export function getAllTeamMembers(): TeamMember[] {
  try {
    const parsed = TeamDataSchema.parse(teamData)
    return parsed.team
  } catch (error) {
    console.error("Failed to parse team.json:", error)
    return []
  }
}

/**
 * Get team member by name (for future detail pages)
 */
export function getTeamMemberByName(name: string): TeamMember | undefined {
  return getAllTeamMembers().find(
    (member) => member.name.toLowerCase() === name.toLowerCase()
  )
}

