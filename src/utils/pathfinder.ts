import { CareerPath, PathStep, Job, Course, Certification } from '../types';
import { certifications } from '../data/certifications';
import { courses } from '../data/courses';
import { jobs } from '../data/jobs';

/**
 * AI Career Pathfinding Engine
 * 
 * This engine uses intelligent algorithms to:
 * 1. Analyze user's current qualifications
 * 2. Identify target job requirements
 * 3. Calculate optimal learning path
 * 4. Recommend courses and certifications
 * 5. Estimate time and cost to goal
 */

interface GraphNode {
  certId: string;
  prerequisites: string[];
  unlocks: string[];
  level: number;
}

export class CareerPathfinder {
  private certGraph: Map<string, GraphNode>;

  constructor() {
    this.certGraph = this.buildCertificationGraph();
  }

  /**
   * Build a directed graph of certification dependencies
   */
  private buildCertificationGraph(): Map<string, GraphNode> {
    const graph = new Map<string, GraphNode>();

    certifications.forEach((cert) => {
      graph.set(cert.id, {
        certId: cert.id,
        prerequisites: cert.prerequisites,
        unlocks: cert.nextCertifications,
        level: this.calculateLevel(cert.prerequisites),
      });
    });

    return graph;
  }

  /**
   * Calculate certification level based on prerequisite chain depth
   */
  private calculateLevel(prerequisites: string[]): number {
    if (prerequisites.length === 0) return 0;
    
    let maxLevel = 0;
    prerequisites.forEach((prereqId) => {
      const node = this.certGraph?.get(prereqId);
      if (node) {
        maxLevel = Math.max(maxLevel, node.level + 1);
      }
    });
    return maxLevel;
  }
  
  /**
   * Main pathfinding algorithm: Find optimal path from current to target
   * Uses modified Dijkstra's algorithm considering prerequisites
   */
  public findOptimalPath(
    currentCerts: string[],
    targetJobId: string
  ): CareerPath {
    const targetJob = jobs.find((j) => j.id === targetJobId);
    if (!targetJob) {
      throw new Error('Target job not found');
    }

    const requiredCerts = targetJob.requiredCertifications;
    const preferredCerts = targetJob.preferredCertifications;
    
    // Find missing certifications
    const missingRequired = requiredCerts.filter(
      (cert) => !currentCerts.includes(cert)
    );
    const missingPreferred = preferredCerts.filter(
      (cert) => !currentCerts.includes(cert)
    );

    // Prioritize required over preferred
    const missingCerts = [...missingRequired, ...missingPreferred];

    if (missingCerts.length === 0) {
      return {
        userId: 'current-user',
        currentCertifications: currentCerts,
        targetJobId,
        missingCertifications: [],
        recommendedCourses: [],
        estimatedTime: '0 weeks - You\'re ready!',
        estimatedCost: 0,
        steps: [],
      };
    }

    // Build ordered learning path considering prerequisites
    const orderedPath = this.topologicalSort(missingCerts, currentCerts);

    // Generate step-by-step recommendations
    const steps = this.generateSteps(orderedPath, currentCerts);

    // Calculate totals
    const totalCost = steps.reduce((sum, step) => {
      const minCost = Math.min(...step.courses.map((c) => c.price));
      return sum + minCost;
    }, 0);

    const totalWeeks = steps.reduce((sum, step) => {
      return sum + this.parseWeeks(step.estimatedDuration);
    }, 0);

    return {
      userId: 'current-user',
      currentCertifications: currentCerts,
      targetJobId,
      missingCertifications: missingCerts,
      recommendedCourses: steps.flatMap((s) => s.courses),
      estimatedTime: `${totalWeeks} weeks`,
      estimatedCost: totalCost,
      steps,
    };
  }

  /**
   * Topological sort to order certifications by prerequisites
   */
  private topologicalSort(
    targetCerts: string[],
    haveCerts: string[]
  ): string[] {
    const visited = new Set<string>(haveCerts);
    const result: string[] = [];

    const visit = (certId: string) => {
      if (visited.has(certId)) return;

      const node = this.certGraph.get(certId);
      if (!node) return;

      // Visit prerequisites first
      node.prerequisites.forEach((prereq) => {
        if (!visited.has(prereq)) {
          visit(prereq);
        }
      });

      visited.add(certId);
      if (targetCerts.includes(certId)) {
        result.push(certId);
      }
    };

    targetCerts.forEach((certId) => visit(certId));

    return result;
  }

  /**
   * Generate detailed steps with course recommendations
   */
  private generateSteps(
    orderedCerts: string[],
    currentCerts: string[]
  ): PathStep[] {
    const steps: PathStep[] = [];
    let tempHave = [...currentCerts];

    orderedCerts.forEach((certId, index) => {
      const cert = certifications.find((c) => c.id === certId);
      if (!cert) return;

      // Find courses for this certification
      const availableCourses = courses.filter(
        (c) => c.certificationId === certId
      );

      // Sort by rating and distance
      availableCourses.sort((a, b) => {
        const ratingDiff = b.rating - a.rating;
        if (Math.abs(ratingDiff) > 0.2) return ratingDiff;
        return a.distance - b.distance;
      });

      // Calculate how many jobs this unlocks
      const unlockCount = this.calculateUnlockCount([...tempHave, certId]);

      const reason = this.generateStepReason(cert, tempHave, index === 0);

      steps.push({
        stepNumber: index + 1,
        certification: cert.name,
        reason,
        courses: availableCourses.slice(0, 3), // Top 3 options
        estimatedDuration: cert.duration,
        unlockCount,
      });

      tempHave.push(certId);
    });

    return steps;
  }

  /**
   * Generate human-readable reason for each step
   */
  private generateStepReason(
    cert: Certification,
    haveCerts: string[],
    isFirst: boolean
  ): string {
    const category = cert.category;
    const track = cert.careerTracks[0];

    if (isFirst) {
      return `Start here: ${cert.name} is a foundational ${category.toLowerCase()} certification that opens doors to ${track} positions.`;
    }

    const missing = cert.prerequisites.filter((p) => !haveCerts.includes(p));
    if (missing.length > 0) {
      return `Build on your foundation: This ${category.toLowerCase()} certification requires your previous training and expands your capabilities.`;
    }

    return `Advance your career: ${cert.name} qualifies you for higher-level ${track} roles with better pay.`;
  }

  /**
   * Calculate how many jobs user can access with given certs
   */
  private calculateUnlockCount(certs: string[]): number {
    return jobs.filter((job) => {
      const required = job.requiredCertifications;
      return required.every((req) => certs.includes(req));
    }).length;
  }

  /**
   * Parse duration string to weeks
   */
  private parseWeeks(duration: string): number {
    const lower = duration.toLowerCase();
    
    if (lower.includes('week')) {
      const match = lower.match(/(\d+)\s*week/);
      return match ? parseInt(match[1]) : 1;
    }
    
    if (lower.includes('day')) {
      const match = lower.match(/(\d+)\s*day/);
      return match ? Math.ceil(parseInt(match[1]) / 5) : 1;
    }
    
    if (lower.includes('hour')) {
      const match = lower.match(/(\d+)\s*hour/);
      const hours = match ? parseInt(match[1]) : 8;
      return Math.ceil(hours / 40); // Assume 40-hour work week
    }

    return 1;
  }

  /**
   * Calculate match score between user and job
   */
  public calculateMatchScore(
    userCerts: string[],
    job: Job
  ): {
    score: number;
    matchedSkills: string[];
    missingSkills: string[];
    message: string;
  } {
    const required = job.requiredCertifications;
    const preferred = job.preferredCertifications;
    const allReqs = [...required, ...preferred];

    const matched = allReqs.filter((req) => userCerts.includes(req));
    const missing = allReqs.filter((req) => !userCerts.includes(req));
    const missingRequired = required.filter((req) => !userCerts.includes(req));

    let score = 0;

    if (missingRequired.length === 0) {
      // Has all required
      const preferredMatch = matched.length - required.length;
      score = 80 + (preferredMatch / preferred.length) * 20;
    } else {
      // Missing some required
      const requiredMatch = required.length - missingRequired.length;
      score = (requiredMatch / required.length) * 60;
    }

    let message = '';
    if (score === 100) {
      message = 'Perfect match! You have all required and preferred qualifications.';
    } else if (score >= 80) {
      message = 'Great match! You meet all requirements.';
    } else if (score >= 60) {
      message = `You're close! Just ${missingRequired.length} certification${missingRequired.length > 1 ? 's' : ''} away.`;
    } else {
      message = `Build your skills: ${missingRequired.length} required certifications needed.`;
    }

    return {
      score: Math.round(score),
      matchedSkills: matched,
      missingSkills: missing,
      message,
    };
  }

  /**
   * Get recommended jobs based on current certifications
   */
  public getRecommendedJobs(userCerts: string[]): Job[] {
    const scored = jobs.map((job) => ({
      job,
      ...this.calculateMatchScore(userCerts, job),
    }));

    // Sort by score descending
    scored.sort((a, b) => b.score - a.score);

    return scored.slice(0, 10).map((s) => s.job);
  }

  public getRecommendedCourses(currentCertifications: string[]): Course[] {
    // If user has no certs, recommend foundational courses
    if (currentCertifications.length === 0) {
      return courses
        .filter(
          (c) =>
            c.name.includes('OSHA') ||
            c.name.includes('Safety') ||
            c.name.includes('Introduction')
        )
        .slice(0, 4);
    }

    // Score each course based on relevance
    const scoredCourses = courses.map((course) => {
      let score = 0;

      // Check if course builds on current certifications
      const courseId = course.name.toLowerCase();
      
      // User has OSHA-10, recommend advanced safety or technical courses
      if (currentCertifications.includes('osha-10')) {
        if (courseId.includes('osha-30') || courseId.includes('hazwoper')) {
          score += 30;
        }
        if (courseId.includes('rigging') || courseId.includes('forklift')) {
          score += 20;
        }
      }

      // User has TWIC, recommend port/maritime courses
      if (currentCertifications.includes('twic')) {
        if (courseId.includes('maritime') || courseId.includes('port')) {
          score += 25;
        }
      }

      // User has welding basics, recommend advanced welding
      if (currentCertifications.includes('welding-basics')) {
        if (courseId.includes('advanced') || courseId.includes('pipe')) {
          score += 35;
        }
      }

      // User has electrical, recommend related courses
      if (currentCertifications.includes('electrical-safety')) {
        if (courseId.includes('instrumentation') || courseId.includes('control')) {
          score += 30;
        }
      }

      // Boost courses that are next logical step
      if (courseId.includes('advanced') && currentCertifications.length >= 2) {
        score += 15;
      }

      // Penalize courses with prerequisites user doesn't have
      const prereqs = this.getPrerequisites(course.name);
      const missingPrereqs = prereqs.filter(
        (prereq) => !currentCertifications.includes(prereq)
      );
      score -= missingPrereqs.length * 10;

      return { course, score };
    });

    // Sort by score and return top recommendations
    return scoredCourses
      .filter((sc) => sc.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((sc) => sc.course)
      .slice(0, 6);
  }

  // Helper to get prerequisites for a course (simplified)
  public getPrerequisites(courseName: string): string[] {
    const courseNameLower = courseName.toLowerCase();
    
    if (courseNameLower.includes('osha-30')) return ['osha-10'];
    if (courseNameLower.includes('advanced welding')) return ['welding-basics'];
    if (courseNameLower.includes('hazwoper')) return ['osha-10'];
    if (courseNameLower.includes('rigging')) return ['osha-10'];
    
    return [];
  }

  /**
   * Find similar career paths - jobs requiring similar certifications
   */
  public findSimilarPaths(targetJobId: string): Job[] {
    const targetJob = jobs.find((j) => j.id === targetJobId);
    if (!targetJob) return [];

    const targetCerts = new Set([
      ...targetJob.requiredCertifications,
      ...targetJob.preferredCertifications,
    ]);

    const similar = jobs
      .filter((job) => job.id !== targetJobId)
      .map((job) => {
        const jobCerts = new Set([
          ...job.requiredCertifications,
          ...job.preferredCertifications,
        ]);

        const overlap = Array.from(targetCerts).filter((cert) =>
          jobCerts.has(cert)
        );

        return {
          job,
          similarity: overlap.length / Math.max(targetCerts.size, jobCerts.size),
        };
      })
      .filter((item) => item.similarity > 0.3)
      .sort((a, b) => b.similarity - a.similarity);

    return similar.slice(0, 5).map((s) => s.job);
  }

  /**
   * Get next best certification to take
   */
  public getNextCertification(userCerts: string[]): Certification | null {
    const currentUnlocked = this.calculateUnlockCount(userCerts);

    const available = certifications.filter((cert) => {
      // Must meet prerequisites
      const meetsPrereqs = cert.prerequisites.every((prereq) =>
        userCerts.includes(prereq)
      );

      // Don't already have it
      const dontHave = !userCerts.includes(cert.id);

      return meetsPrereqs && dontHave;
    });

    if (available.length === 0) return null;

    // Score each by how many jobs it unlocks
    const scored = available.map((cert) => {
      const afterUnlocked = this.calculateUnlockCount([...userCerts, cert.id]);
      const newJobs = afterUnlocked - currentUnlocked;

      return {
        cert,
        impact: newJobs,
        level: this.certGraph.get(cert.id)?.level || 0,
      };
    });

    // Sort by impact (job unlocks) and level
    scored.sort((a, b) => {
      if (a.impact !== b.impact) return b.impact - a.impact;
      return a.level - b.level;
    });

    return scored[0]?.cert || null;
  }
}

// Export singleton instance
export const pathfinder = new CareerPathfinder();
