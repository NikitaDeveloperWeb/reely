'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AvatarUser } from '.';
import { Button } from '../ui/button';
import { useSession } from 'next-auth/react';
import { Send, Trash2, Edit2 } from 'lucide-react';
import { formatDistanceToNow } from '@/shared/lib/time-format';
import { useAddComment, useDeleteComment, useComments } from '@/shared/hooks/use-comments';
import { useAddReply } from '@/shared/hooks/use-add-reply';
import { useEditComment } from '@/shared/hooks/use-edit-comment';
import { useEditReply } from '@/shared/hooks/use-edit-reply';
import { useDeleteReply } from '@/shared/hooks/use-delete-reply';
interface Props {
  videoId: string;
}

export const Comments: React.FC<Props> = ({ videoId }) => {
  const { data: session } = useSession();
  const { data: comments = [], isLoading } = useComments(videoId);
  const { mutate: addReply } = useAddReply(videoId);
  const { mutate: addComment, isPending: commentPending } = useAddComment(videoId);
  const { mutate: deleteComment } = useDeleteComment(videoId);
  const { mutate: editComment } = useEditComment(videoId);
  const { mutate: editReply } = useEditReply(videoId);
  const { mutate: deleteReply } = useDeleteReply(videoId);
  const [newComment, setNewComment] = useState('');
  const [replyText, setReplyText] = useState('');
  const [activeReply, setActiveReply] = useState<string | null>(null);

  // Редактирование комментария
  const [edit, setEdit] = useState<{ commentId: string; text: string } | null>(null);
  // Редактирование ответа
  const [editReplyState, setEditReplyState] = useState<{ replyId: string; text: string } | null>(
    null,
  );

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    addComment(newComment);
    setNewComment('');
  };

  const handleAddReply = (commentId: string) => {
    if (!replyText.trim()) return;
    addReply({ commentId, text: replyText });
    setReplyText('');
    setActiveReply(null);
  };

  if (isLoading) {
    return <div>Загрузка комментариев...</div>;
  }

  return (
    <div className="mt-8 p-5">
      <h2 className="text-xl font-semibold">{comments.length} комментариев</h2>

      {/* Форма нового комментария */}
      <div className="flex mt-4 space-x-4">
        <AvatarUser
          src={session?.user?.avatar?.src || '/avatar-placeholder.jpg'}
          firstname={session?.user?.firstName || 'Гость'}
          size="sm"
          lastname=""
        />
        <div className="flex-1">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Добавьте комментарий..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
            rows={2}
          />
          <div className="flex justify-end mt-2">
            <Button
              disabled={!newComment.trim() || commentPending}
              onClick={handleAddComment}
              size="sm"
              className="flex items-center gap-1">
              <Send size={16} /> {commentPending ? 'Отправка...' : 'Опубликовать'}
            </Button>
          </div>
        </div>
      </div>

      {/* Список комментариев */}
      <div className="mt-6 space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="flex space-x-3">
            <Link href={`/profile/${comment.userId}`}>
              <AvatarUser
                src={comment.user?.avatar?.src || ''}
                firstname={comment.user?.firstname || 'Пользователь'}
                size="sm"
                lastname=""
              />
            </Link>
            <div className="flex-1">
              {/* Комментарий */}
              <div className="bg-gray-100 rounded-lg p-3 relative">
                <div className="flex items-center gap-2 mb-1">
                  <Link
                    href={`/profile/${comment.user?.id}`}
                    className="font-medium text-gray-900 hover:underline">
                    {comment.user?.firstname}
                  </Link>
                  <span className="text-sm text-gray-500">
                    {comment.createdAt && formatDistanceToNow(new Date(comment.createdAt))} назад
                  </span>
                </div>

                {/* Режим редактирования комментария */}
                {edit?.commentId === comment.id ? (
                  <div className="space-y-2">
                    <textarea
                      value={edit.text}
                      onChange={(e) => setEdit({ ...edit, text: e.target.value })}
                      className="w-full p-2 border border-gray-300 rounded focus:outline-none"
                      rows={2}
                    />
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => {
                          editComment({ commentId: comment.id, text: edit.text });
                          setEdit(null);
                        }}
                        disabled={!edit.text.trim()}>
                        Сохранить
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setEdit(null)}>
                        Отмена
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-800">{comment.text}</p>
                )}

                {/* Кнопки действий — только владельцу */}
                {session?.user.id === comment.userId && !edit?.commentId && (
                  <div className="absolute top-2 right-2 flex gap-1">
                    <button
                      onClick={() => setEdit({ commentId: comment.id, text: comment.text })}
                      className="text-blue-600 hover:text-blue-800 p-1"
                      aria-label="Редактировать">
                      <Edit2 size={14} />
                    </button>
                    <button
                      onClick={() => deleteComment(comment.id)}
                      className="text-red-500 hover:text-red-700 p-1"
                      aria-label="Удалить">
                      <Trash2 size={14} />
                    </button>
                  </div>
                )}
              </div>

              {/* Кнопка "Ответить" */}
              {!edit?.commentId && (
                <button
                  onClick={() => setActiveReply(comment.id)}
                  className="text-blue-600 hover:underline text-sm mt-1">
                  Ответить
                </button>
              )}

              {/* Форма ответа */}
              {activeReply === comment.id && !edit?.commentId && (
                <div className="flex mt-2 space-x-3">
                  <AvatarUser
                    src={session?.user?.avatar?.src || '/avatar-placeholder.jpg'}
                    firstname={session?.user?.firstName || 'Гость'}
                    size="sm"
                    lastname=""
                  />
                  <div className="flex-1">
                    <textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Напишите ответ..."
                      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-500"
                      rows={2}
                    />
                    <div className="flex justify-end mt-1">
                      <Button
                        size="sm"
                        onClick={() => handleAddReply(comment.id)}
                        disabled={!replyText.trim()}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3">
                        Отправить
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Ответы */}
              {comment.answerForComments.length > 0 && (
                <div className="mt-3 ml-6 space-y-3">
                  {comment.answerForComments.map((reply) => (
                    <div key={reply.id} className="flex space-x-3">
                      <Link href={`/profile/${reply.userId}`}>
                        <AvatarUser
                          src={reply.user?.avatar?.src || ''}
                          firstname={reply.user?.firstname || 'Пользователь'}
                          size="sm"
                          lastname=""
                        />
                      </Link>
                      <div className="flex-1">
                        <div className="bg-gray-50 rounded-lg p-2">
                          <div className="flex items-center gap-2 mb-1">
                            <Link
                              href={`/profile/${reply.user?.id}`}
                              className="font-medium text-gray-900 hover:underline">
                              {reply.user?.firstname}
                            </Link>
                            <span className="text-xs text-gray-500">
                              {reply.createdAt && formatDistanceToNow(new Date(reply.createdAt))}{' '}
                              назад
                            </span>
                          </div>

                          {/* Режим редактирования ответа */}
                          {editReplyState?.replyId === reply.id ? (
                            <div className="space-y-2">
                              <textarea
                                value={editReplyState.text}
                                onChange={(e) =>
                                  setEditReplyState({ ...editReplyState, text: e.target.value })
                                }
                                className="w-full p-1 border border-gray-300 rounded focus:outline-none text-sm"
                                rows={1}
                              />
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  onClick={() => {
                                    editReply({ replyId: reply.id, text: editReplyState.text });
                                    setEditReplyState(null);
                                  }}
                                  disabled={!editReplyState.text.trim()}>
                                  Сохр.
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setEditReplyState(null)}>
                                  Отм.
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <p className="text-gray-800 text-sm">{reply.text}</p>
                          )}
                        </div>

                        {/* Кнопки действий — только владельцу ответа */}
                        {session?.user.id === reply.userId && !editReplyState?.replyId && (
                          <div className="flex gap-2 ml-1 mt-1">
                            <button
                              onClick={() =>
                                setEditReplyState({ replyId: reply.id, text: reply.text })
                              }
                              className="text-blue-600 hover:text-blue-800 text-xs"
                              aria-label="Редактировать ответ">
                              Редакт.
                            </button>
                            <button
                              onClick={() => deleteReply(reply.id)}
                              className="text-red-500 hover:text-red-700 text-xs"
                              aria-label="Удалить ответ">
                              Удалить
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
