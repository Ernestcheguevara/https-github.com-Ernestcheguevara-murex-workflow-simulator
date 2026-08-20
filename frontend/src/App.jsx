import React, { useState } from 'react'
import { Layout, Menu, Card, Button, Table, Steps, Tag, Space, message } from 'antd'
import { 
  DatabaseOutlined, 
  PlayCircleOutlined, 
  CheckCircleOutlined,
  PlusOutlined
} from '@ant-design/icons'

const { Header, Content, Sider } = Layout

function App() {
  const [trades, setTrades] = useState([])
  const [currentStep, setCurrentStep] = useState(0)

  const createTrade = () => {
    const newTrade = {
      id: `TRD-${Date.now()}`,
      type: 'FX_SWAP',
      counterparty: 'Goldman Sachs',
      nominal: 1000000,
      currency: 'USD',
      status: 'DRAFT',
      version: 1
    }
    setTrades([...trades, newTrade])
    message.success('Trade created successfully!')
  }

  const runWorkflow = () => {
    setCurrentStep(1)
    setTimeout(() => setCurrentStep(2), 1000)
    setTimeout(() => setCurrentStep(3), 2000)
    message.success('Workflow completed!')
  }

  const columns = [
    { title: 'Trade ID', dataIndex: 'id', key: 'id' },
    { title: 'Type', dataIndex: 'type', key: 'type' },
    { title: 'Counterparty', dataIndex: 'counterparty', key: 'counterparty' },
    { title: 'Nominal', dataIndex: 'nominal', key: 'nominal' },
    { title: 'Currency', dataIndex: 'currency', key: 'currency' },
    { 
      title: 'Status', 
      dataIndex: 'status', 
      key: 'status',
      render: (status) => <Tag color={status === 'DRAFT' ? 'orange' : 'green'}>{status}</Tag>
    }
  ]

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center' }}>
        <h1 style={{ color: 'white', margin: 0 }}>Murex Workflow Simulator</h1>
      </Header>
      <Layout>
        <Sider width={200} style={{ background: '#fff' }}>
          <Menu mode="inline" defaultSelectedKeys={['1']} style={{ height: '100%' }}>
            <Menu.Item key="1" icon={<DatabaseOutlined />}>Trade Repository</Menu.Item>
            <Menu.Item key="2" icon={<PlayCircleOutlined />}>Pre-Trade Workflow</Menu.Item>
            <Menu.Item key="3" icon={<CheckCircleOutlined />}>Post-Trade Workflow</Menu.Item>
          </Menu>
        </Sider>
        <Layout style={{ padding: '24px' }}>
          <Content>
            <Card title="Trade Repository" extra={<Button type="primary" icon={<PlusOutlined />} onClick={createTrade}>New Trade</Button>}>
              <Table columns={columns} dataSource={trades} rowKey="id" />
            </Card>
            <Card title="Workflow Status" style={{ marginTop: 16 }}>
              <Steps current={currentStep}>
                <Steps.Step title="Initiated" description="Trade created" />
                <Steps.Step title="Pricing" description="Calculating rates" />
                <Steps.Step title="Booking" description="Validating trade" />
                <Steps.Step title="Completed" description="Workflow finished" />
              </Steps>
              <div style={{ marginTop: 16 }}>
                <Button type="primary" onClick={runWorkflow}>Run Workflow</Button>
              </div>
            </Card>
          </Content>
        </Layout>
      </Layout>
    </Layout>
  )
}

export default App