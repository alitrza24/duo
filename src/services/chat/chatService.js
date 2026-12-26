import { supabase } from '../../lib/supabase/client.js'
import { ApiError } from '../api/errors.js'

function getClient() {
  if (!supabase) {
    throw new ApiError(
      'Supabase is not configured.',
      null,
      'CONFIG_ERROR'
    )
  }

  return supabase
}

export async function sendMessage({
  content,
  messageType = 'text',
  replyToId = null,
}) {
  const client = getClient()

  const { data, error } = await client.rpc('send_message', {
    p_content: content,
    p_message_type: messageType,
    p_reply_to_id: replyToId,
  })

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'SEND_MESSAGE_ERROR'
    )
  }

  return data
}

export async function editMessage(messageId, content) {
  const client = getClient()

  const { data, error } = await client.rpc('edit_message', {
    p_message_id: messageId,
    p_content: content,
  })

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'EDIT_MESSAGE_ERROR'
    )
  }

  return data
}

export async function deleteMessageForMe(messageId) {
  const client = getClient()

  const { data, error } = await client.rpc('delete_message_for_me', {
    p_message_id: messageId,
  })

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'DELETE_MESSAGE_FOR_ME_ERROR'
    )
  }

  return data
}

export async function deleteMessageForBoth(messageId) {
  const client = getClient()

  const { data, error } = await client.rpc('delete_message_for_both', {
    p_message_id: messageId,
  })

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'DELETE_MESSAGE_FOR_BOTH_ERROR'
    )
  }

  return data
}

export async function markMessagesDelivered() {
  const client = getClient()

  const { data, error } = await client.rpc('mark_messages_delivered')

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'MARK_MESSAGES_DELIVERED_ERROR'
    )
  }

  return data
}

export async function markMessagesRead() {
  const client = getClient()

  const { data, error } = await client.rpc('mark_messages_read')

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'MARK_MESSAGES_READ_ERROR'
    )
  }

  return data
}

export async function searchMessages(query, limit = 50) {
  const client = getClient()

  const { data, error } = await client.rpc('search_messages', {
    p_query: query,
    p_limit: limit,
  })

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'SEARCH_MESSAGES_ERROR'
    )
  }

  return data ?? []
}

export async function getPinnedMessages() {
  const client = getClient()

  const { data, error } = await client.rpc('get_pinned_messages')

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'GET_PINNED_MESSAGES_ERROR'
    )
  }

  return data ?? []
}

export async function pinMessage(messageId) {
  const client = getClient()

  const { data, error } = await client.rpc('pin_message', {
    p_message_id: messageId,
  })

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'PIN_MESSAGE_ERROR'
    )
  }

  return data
}

export async function unpinMessage(messageId) {
  const client = getClient()

  const { data, error } = await client.rpc('unpin_message', {
    p_message_id: messageId,
  })

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'UNPIN_MESSAGE_ERROR'
    )
  }

  return data
}

export async function getMessages({
  beforeCreatedAt = null,
  beforeId = null,
  limit = 50,
} = {}) {
  const client = getClient()

  const { data, error } = await client.rpc('get_messages', {
    p_before_created_at: beforeCreatedAt,
    p_before_id: beforeId,
    p_limit: limit,
  })

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'GET_MESSAGES_ERROR'
    )
  }

  return data ?? []
}

export async function createMessageAttachment({
  messageId,
  storagePath,
  fileName,
  mimeType,
  fileSize,
  attachmentType,
}) {
  const client = getClient()

  const { data, error } = await client.rpc('create_message_attachment', {
    p_message_id: messageId,
    p_storage_path: storagePath,
    p_file_name: fileName,
    p_mime_type: mimeType,
    p_file_size: fileSize,
    p_attachment_type: attachmentType,
  })

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'CREATE_MESSAGE_ATTACHMENT_ERROR'
    )
  }

  return data
}

export async function getMessageAttachments(messageId) {
  const client = getClient()

  const { data, error } = await client.rpc('get_message_attachments', {
    p_message_id: messageId,
  })

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'GET_MESSAGE_ATTACHMENTS_ERROR'
    )
  }

  return data ?? []
}

export async function deleteMessageAttachment(attachmentId) {
  const client = getClient()

  const { data, error } = await client.rpc('delete_message_attachment', {
    p_attachment_id: attachmentId,
  })

  if (error) {
    throw new ApiError(
      error.message,
      null,
      'DELETE_MESSAGE_ATTACHMENT_ERROR'
    )
  }

  return data
}