import React, { useEffect, useState } from 'react';
import { Button, Flex, Input, Modal, Space, Table, Tag, Form, Upload } from 'antd';
import axios from 'axios';
import { UploadOutlined } from '@ant-design/icons';
import { toast } from 'react-toastify';


const Hotels = () => {
  const [hotels, setHotels] = useState([])
  const [loading, setLoading] = useState(true)
  const [select, setSelect] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const normFile = (e) => {
    if (Array.isArray(e)) return e;
    return e?.fileList;
  };

  async function getHotels() {
    try{
      let res = await axios.get(`https://v1.turbotravel.uz/api/hotels`)
      setHotels(res.data.data);
      
    }catch(err){
      console.log(err);
    }finally{
      setLoading(false)
    }
  }

  useEffect(() => {
    getHotels()
  }, [])

  const deleteHotels = async (id) => {
    let token = localStorage.getItem("token")

    try{
      await axios.delete(`https://v1.turbotravel.uz/api/hotels/${id}`, {
        headers:{
          "Authorization": `Bearer ${token}`
        }
      });
      getHotels();
      toast.success("O'chirildi")
    }catch(err){
      console.log(err);
      toast.error("ishlamayapti")
    }
  }

  const editHotels = (item) => {
    setSelect(item.id)
    setIsModalOpen(true);
    console.log(item);
    form.setFieldsValue(item);
    
  }
  
  const columns = [
    {
      title: "O'zbekcha",
      dataIndex: 'name_uz',
      key: 'name_uz',
    },
    {
      title: 'English',
      dataIndex: 'name_en',
      key: 'name_en',
    },
    {
      title: 'Russia',
      dataIndex: 'name_ru',
      key: 'name_ru',
    },
    {
      title: 'Turkish',
      dataIndex: 'name_tr',
      key: 'name_tr',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button type='primary' onClick={() => editHotels(record)}>Edit</Button>
          <Button danger onClick={() => deleteHotels(record.id)}>Delete</Button>
        </Space>
      ),
    },
  ];

  const onFinish =async(values) => {
    const formData = new FormData();
    
    formData.append("images", values.images[0].originFileObj);
    formData.append("name_uz", values.name_uz);
    formData.append("name_en", values.name_en);
    formData.append("name_ru", values.name_ru);
    formData.append("name_tr", values.name_tr);
    formData.append("text_uz", values.text_uz);
    formData.append("text_en", values.text_en);
    formData.append("text_ru", values.text_ru);
    formData.append("text_tr", values.text_tr);


    console.log(formData);
    

    let token = localStorage.getItem("token")
    try{
      if(select){
        await axios.put(`https://v1.turbotravel.uz/api/hotels/${select}`, formData, {
          headers:{
            "Authorization": `Bearer ${token}`
          }
        })
      }else{
        await axios.post(`https://v1.turbotravel.uz/api/hotels`, formData, {
          headers:{
            "Authorization": `Bearer ${token}`
          }
        })
      }
      setSelect(null)
      toast.success("qo'shildi");
      setIsModalOpen(false);
      form.resetFields();
    }catch(err){
      console.log(err);
    }
  };
  const onFinishFailed = errorInfo => {
    console.log('Failed:', errorInfo);
  };
  return(<> 
   <Button style={{marginBottom:"20px"}} type="primary" onClick={showModal}>
        Add Hotels
    </Button>
    <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={
          []
        }
      >
        <Form
          form={form}
          name="basic"
          layout="vertical"
          labelCol={{ span: 32 }}
          wrapperCol={{ span: 32 }}
          style={{ maxWidth: 600 }}
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >

          <Form.Item
            type="file"
            style={{width:"100%"}}
            label="Rasmni joylash"
            name="images"
            valuePropName="fileList"
            getValueFromEvent={normFile}
            rules={[{ required: true, message: 'Input image' }]}
          >
            <Upload>
              <Button icon={<UploadOutlined />}>Click to Upload</Button>
            </Upload>
          </Form.Item>

          <Form.Item
            label="O'zbekcha"
            name="name_uz"
            rules={[{ required: true, message: 'Input your country' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="English"
            name="name_en"
            rules={[{ required: true, message: 'Input your country' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Russia"
            name="name_ru"
            rules={[{ required: true, message: 'Input your country' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Turkish"
            name="name_tr"
            rules={[{ required: true, message: 'Input your country' }]}
          >
            <Input />
          </Form.Item>
          
          <Form.Item
            label="O'zbekcha text"
            name="text_uz"
            rules={[{ required: true, message: 'Input your prods' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="English text"
            name="text_en"
            rules={[{ required: true, message: 'Input your prods' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Russia text"
            name="text_ru"
            rules={[{ required: true, message: 'Input your prods' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Turkish text"
            name="text_tr"
            rules={[{ required: true, message: 'Input your prods' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item label={null}>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    <Table
    rowKey="id"
    columns={columns}
    dataSource={hotels}
    loading={loading}/>
  </>
  )
;
}
export default Hotels;