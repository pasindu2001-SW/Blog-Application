import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import axios from "../../utils/axiosInstance";
import { useNavigate, useParams } from "react-router-dom";
import addPostValidator from "../../validator/addPostValidator";



const initialFormData = {
    title: "",
    desc: "",
    category: "",
};

const initialFormError = {
    title: "",
    category: "",
};

const UpdatePost = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [formError, setFormError] = useState(initialFormError);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [extensionError, setExtensionError] = useState(null);
  const [fileId, setFileId] = useState(null);
  const [isDisabled, setIsDisabled] = useState(false);

  const navigate = useNavigate();

  const params = useParams();
  const postId = params.id;

useEffect(() => {
  if (!postId) return;

  const getPost = async () => {
    try {
      const response = await axios.get(`/posts/${postId}`);
      const post = response.data.data.post;

      setFormData({
        title: post.title || "",
        desc: post.desc || "",
        category: post.category?._id || "",
        file: post.file?._id || null,
      });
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
    const getCategory = async () => {
      try {
        const response = await axios.get("/category?size=1000");
        setCategories(response.data.data.categories);
      } catch (error) {
        toast.error(error.response?.data?.message || "Error", {
          position: "top-right",
          autoClose: true,
        });
      }
    };

    getCategory();
  }, []);

  const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
        e.preventDefault();

        const errors = addPostValidator({
            title: formData.title,
            category: formData.category,
        });
        if (errors.title || errors.category) {
            setFormError(errors);
        } else {
          try {
        setLoading(true);

        let  input = formData;

        if (fileId) {
          input = { ...input, file: fileId };
        }
        // api request
        const response = await axios.put(`/posts/${postId}`, input);
        const data = response.data;

    
        toast.success(data.message, {
          position: "top-right",
          autoClose: true,
        });
        setFormData(initialFormData);
        setFormError(initialFormError);
        setLoading(false);
         navigate(`/posts/detail-post/${postId}`);
        
    
      } catch (error) {
        setLoading(false);
        setFormError(initialFormError);
        const response = error.response;
        const data = response.data;
        toast.error(data.message, {
          position: "top-right",
          autoClose: true,
        });
      }
        }
    };

const handleFileChange =  async(e) => {
  console.log(e.target.files);

  const formInput = new FormData();
  formInput.append("image", e.target.files[0]);

  const type = e.target.files[0].type;
  if (type === "image/jpeg" || type === "image/png" || type === "image/jpg") {
    setExtensionError(null);

        try {
        setIsDisabled(true);
        // api request
        const response = await axios.post("/file/upload", formInput);
        const data = response.data;
        setFileId(data.data._id);
    
        toast.success(data.message, {
          position: "top-right",
          autoClose: true,
        });
        setIsDisabled(false);
    
      } catch (error) {
        setLoading(false);
        setIsDisabled(false);
        setFormError(initialFormError);
        const response = error.response;
        const data = response.data;
        toast.error(data.message, {
          position: "top-right",
          autoClose: true,
        });
      }

}else {
  setExtensionError("Only jpg, jpeg, png files are allowed");
};
};


  return (
    <div>
      <button className="button button-block" onClick={() => navigate(-1)}>Go Back</button>
      <div className="form-container">
        <form className="inner-container" onSubmit={handleSubmit}>
          <h2 className="form-title">Update Post</h2>
          <div className="form-group">
            <label>Title</label>
            <input
              className="form-control"
              type="text"
              name="title"
              placeholder="React blog post"
              value={formData.title}
              onChange={handleChange}
            />
            {formError.title && <p className="error">{formError.title}</p>}
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              className="form-control"
              type="text"
              name="desc"
              placeholder="Lorem ipsum"
              value={formData.desc}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="form-group">
            <label>Select an image</label>
            <input
              className="form-control"
              type="file"
              name="file"
              placeholder="Lorem ipsum"
              onChange={handleFileChange}
            />
            {extensionError && <p className="error">{extensionError}</p>}
          </div>

          <div className="form-group">
            <label>Select a category</label>
            <select className="form-control" name="category" value={formData.category} onChange={handleChange}>

              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.title}
                </option>
              ))}

            </select>
            {formError.category && <p className="error">{formError.category}</p>}
          </div>

          <div className="form-group">
            <input 
            className="button" 
            type="submit" 
            disabled={isDisabled}
            value={`${loading ? "Updating..." : "Update"}`} />
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdatePost;