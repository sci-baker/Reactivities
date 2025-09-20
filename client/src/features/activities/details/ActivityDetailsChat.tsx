import { Box, Typography, Card, CardContent, TextField, Avatar, CircularProgress } from "@mui/material";
import { Link, useParams } from "react-router"; // تأكد من أن الاستيراد من 'react-router-dom'
import { timeAgo } from "../../../lib/util/util";
import { type FieldValues, useForm } from "react-hook-form";
import { observer } from "mobx-react-lite";
import { useComments } from "../../../lib/hooks/UseComments";

const ActivityDetailsChat = observer(function ActivityDetailsChat() {
    const { id } = useParams();
    const { commentStore } = useComments(id);
    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm({
        mode: 'onSubmit', // تحديد الوضع ليكون أكثر وضوحاً
        reValidateMode: 'onChange',
    });

    const addComment = async (data: FieldValues) => {
        if (!id) return;
        try {
            await commentStore.hubConnection?.invoke('SendComment', {
                activityId: id,
                body: data.body
            });
            reset();
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            <Box
                sx={{
                    textAlign: 'center',
                    bgcolor: 'primary.main',
                    color: 'white',
                    padding: 2
                }}
            >
                <Typography variant="h6">Chat about this event</Typography>
            </Box>
            <Card>
                <CardContent>
                    <div>
                        {/* 
                            -- التغيير الأساسي هنا --
                            لقد أضفنا onSubmit إلى وسم الفورم لربطه مع react-hook-form بشكل صحيح
                        */}
                        <form onSubmit={handleSubmit(addComment)}>
                            <TextField
                                {...register('body', { required: true })}
                                variant="outlined"
                                fullWidth
                                multiline
                                rows={2}
                                placeholder="Enter your comment (Enter to submit, SHIFT + Enter for new line)"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault(); // لمنع إدخال سطر جديد
                                        handleSubmit(addComment)(); // تشغيل الإرسال يدوياً
                                    }
                                }}
                                InputProps={{ // تم تغيير slotProps إلى InputProps لتوافقية أفضل
                                    endAdornment: isSubmitting ? (
                                        <CircularProgress size={24} />
                                    ) : null
                                }}
                            />
                        </form>
                    </div>

                    <Box sx={{ height: 400, overflow: 'auto' }}>
                        {commentStore.comments.map(comment => (
                            <Box key={comment.id} sx={{ display: 'flex', my: 2 }}>
                                <Avatar src={comment.imageUrl || undefined} alt={'user image'} sx={{ mr: 2 }} />
                                <Box display='flex' flexDirection='column'>
                                    <Box display='flex' alignItems='center' gap={3}>
                                        <Typography component={Link} to={`/profiles/${comment.userId}`}
                                            variant="subtitle1" sx={{ fontWeight: 'bold', textDecoration: 'none' }}>
                                            {comment.displayName}
                                        </Typography>
                                        <Typography variant="body2" color="textSecondary">
                                            {timeAgo(comment.createdAt)}
                                        </Typography>
                                    </Box>

                                    <Typography sx={{ whiteSpace: 'pre-wrap' }}>{comment.body}</Typography>
                                </Box>
                            </Box>
                        ))}
                    </Box>
                </CardContent>
            </Card>
        </>
    )
});

export default ActivityDetailsChat;