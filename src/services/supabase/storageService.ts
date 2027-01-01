import { supabase } from '@/lib/supabase'

const BUCKET = 'campustrace-uploads'

/**
 * Private Supabase Storage service.
 * All files are stored under `<user_id>/<folder>/<timestamp>-<filename>`
 * and accessed via short-lived signed URLs.
 */
export const storageService = {
  async uploadFile(userId: string, folder: string, file: File): Promise<string> {
    if (!supabase) throw new Error('Supabase is not configured')
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
    const path = `${userId}/${folder}/${Date.now()}-${safeName}`

    const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
      upsert: false,
      contentType: file.type || undefined,
    })

    if (error) throw new Error(error.message)
    return path
  },

  async getSignedUrl(path: string, expiresInSeconds = 300): Promise<string> {
    if (!supabase) throw new Error('Supabase is not configured')
    const { data, error } = await supabase.storage
      .from(BUCKET)
      .createSignedUrl(path, expiresInSeconds)

    if (error || !data?.signedUrl) {
      throw new Error(error?.message ?? 'Failed to create signed URL')
    }
    return data.signedUrl
  },

  async deleteFile(path: string): Promise<void> {
    if (!supabase) throw new Error('Supabase is not configured')
    const { error } = await supabase.storage.from(BUCKET).remove([path])
    if (error) throw new Error(error.message)
  },
}
