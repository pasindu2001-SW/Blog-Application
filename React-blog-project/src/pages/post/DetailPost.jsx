import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "../../utils/axiosInstance";
import moment from "moment";
import { Modal, Button } from "react-bootstrap";

const DetailPost = () => {
  const [post, setPost] = useState(null);
  const [fileUrl, setFileUrl] = useState(null);
  const [showModel, setShowModal] = useState(false);

  const navigate = useNavigate();
  const { id: postId } = useParams();

  useEffect(() => {
    if (!postId) return;

    const getPost = async () => {
      try {
        const response = await axios.get(`/posts/${postId}`);
        setPost(response.data.data.post);
      } catch (error) {
        toast.error(error.response?.data?.message || "Error", {
          position: "top-right",
          autoClose: true,
        });
      }
    };

    getPost();
  }, [postId]);

  useEffect(() => {
    if (post && post.file) {
      const getFile = async () => {
        try {
          const response = await axios.get(`/file/signed-url?key=${post.file.key}`);
          setFileUrl(response.data.body.url);
        } catch (error) {
          toast.error(error.response?.data?.message || "Error", {
            position: "top-right",
            autoClose: true,
          });
        }
      };

      getFile();
    }
  }, [post]);

    const handleDelete = async() => {
    try {
      const response = await axios.delete(`/posts/${postId}`);

      setShowModal(false);

      toast.success(response.data.message, {
          position: "top-right",
          autoClose: true,
        });

      navigate("/posts");

    } catch (error) {
      setShowModal(false);
      toast.error(error.response?.data?.message || "Error", {
          position: "top-right",
          autoClose: true,
        });
    }
  };

  return (
    <div>
      <button className="button button-block" onClick={() => navigate(-1)}>Go Back</button>

      <div style={{ display: "flex", gap: "15px", alignItems: "center"}}>
        <button className="button" style={{ width: "auto" }} onClick={() => navigate(`/posts/update-post/${postId}`)}>
          Update Post
        </button>
        <button className="button" style={{ width: "auto" }} onClick={()=> setShowModal(true)}>Delete Post</button>
      </div>

      <div className="detail-container">
        <h2 className="post-title">{post?.title}</h2>
        <h5 className="post-category">Category: {post?.category?.title}</h5>
        <h5 className="post-category">
          Created at: {post?.createdAt && moment(post.createdAt).format("YYYY-MM-DD HH:mm:ss")}
        </h5>
        <h5 className="post-category">
          Updated at: {post?.updatedAt && moment(post.updatedAt).format("YYYY-MM-DD HH:mm:ss")}
        </h5>
        <p className="post-desc">{post?.desc}</p>

        {fileUrl && <img src={fileUrl} alt="Post Image" />}
      </div>

      <Modal show={showModel} onHide={() => {setShowModal(false);}}>
        <Modal.Header closeButton={true}>
          <Modal.Title>Are you sure you want to delete?</Modal.Title>
        </Modal.Header>

        <Modal.Footer>
          <div style={{margin:"0 auto"}}>
            <Button className="yes-button" onClick={handleDelete}>Yes</Button>
            <Button className="no-button" onClick={() => {setShowModal(false);}}>No</Button>
          </div>
        </Modal.Footer>
      </Modal>


    </div>
  );
};

export default DetailPost;
