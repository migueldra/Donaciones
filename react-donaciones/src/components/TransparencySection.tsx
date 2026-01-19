import { FileText, Download, Eye } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import ScrollReveal from './ScrollReveal'

const TransparencySection = () => {
  const reports = [
    { id: 1, title: 'Reporte Q1 2024', date: '2024-03-31', amount: '$450,000', status: 'Publicado' },
    { id: 2, title: 'Reporte Q2 2024', date: '2024-06-30', amount: '$520,000', status: 'Publicado' },
    { id: 3, title: 'Reporte Q3 2024', date: '2024-09-30', amount: '$580,000', status: 'Publicado' },
    { id: 4, title: 'Reporte Q4 2024', date: '2024-12-31', amount: '$620,000', status: 'En proceso' },
  ]

  const fundAllocation = [
    { category: 'Programas directos', percentage: 75, amount: '$1,627,500' },
    { category: 'Operaciones', percentage: 15, amount: '$325,500' },
    { category: 'Recaudación', percentage: 7, amount: '$151,900' },
    { category: 'Reserva', percentage: 3, amount: '$65,100' },
  ]

  const audits = [
    { year: 2024, firm: 'AuditPro Colombia', status: 'Completada', date: '2024-12-15' },
    { year: 2023, firm: 'AuditPro Colombia', status: 'Completada', date: '2023-12-20' },
    { year: 2022, firm: 'AuditPro Colombia', status: 'Completada', date: '2022-12-18' },
  ]

  return (
    <section id="transparencia" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto max-w-6xl">
        <ScrollReveal direction="fade" delay={0.2}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-cyan/10 mb-4">
              <Eye className="h-8 w-8 text-neon-cyan" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="neon-text">Transparencia</span>
              <span className="text-white"> total</span>
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Creemos en la transparencia absoluta. Aquí está toda la información sobre nuestros fondos, 
              supervisados por nuestro comité rabínico.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.3}>
          <Tabs defaultValue="reportes" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="reportes">Reportes</TabsTrigger>
            <TabsTrigger value="destino">Destino de fondos</TabsTrigger>
            <TabsTrigger value="auditorias">Auditorías</TabsTrigger>
          </TabsList>

          <TabsContent value="reportes">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-neon-cyan" />
                  Reportes financieros
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-3 px-4 text-white/80 font-semibold">Reporte</th>
                        <th className="text-left py-3 px-4 text-white/80 font-semibold">Fecha</th>
                        <th className="text-left py-3 px-4 text-white/80 font-semibold">Monto</th>
                        <th className="text-left py-3 px-4 text-white/80 font-semibold">Estado</th>
                        <th className="text-left py-3 px-4 text-white/80 font-semibold">Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reports.map((report) => (
                        <tr key={report.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="py-3 px-4 text-white">{report.title}</td>
                          <td className="py-3 px-4 text-white/70">{report.date}</td>
                          <td className="py-3 px-4 neon-text font-semibold">{report.amount}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded text-xs ${
                              report.status === 'Publicado'
                                ? 'bg-neon-green/20 text-neon-green'
                                : 'bg-yellow-500/20 text-yellow-500'
                            }`}>
                              {report.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <a
                              href="#"
                              className="text-neon-cyan hover:text-neon-pink transition-colors flex items-center gap-1"
                              onClick={(e) => {
                                e.preventDefault()
                                // Mock download
                                alert('Descargando reporte... (simulado)')
                              }}
                            >
                              <Download className="h-4 w-4" />
                              PDF
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="destino">
            <Card>
              <CardHeader>
                <CardTitle>Destino de los fondos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {fundAllocation.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-white font-medium">{item.category}</span>
                        <div className="flex items-center gap-4">
                          <span className="text-white/70 text-sm">{item.percentage}%</span>
                          <span className="neon-text font-semibold">{item.amount}</span>
                        </div>
                      </div>
                      <div className="w-full bg-dark-card/50 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full bg-neon-gradient transition-all duration-500"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="auditorias">
            <Card>
              <CardHeader>
                <CardTitle>Auditorías externas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {audits.map((audit, index) => (
                    <div
                      key={index}
                      className="glass rounded-lg p-4 border border-white/10 hover:border-neon-cyan/50 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="text-white font-semibold text-lg">Auditoría {audit.year}</h4>
                          <p className="text-white/60 text-sm mt-1">{audit.firm}</p>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-neon-green/20 text-neon-green text-xs font-medium">
                          {audit.status}
                        </span>
                      </div>
                      <p className="text-white/50 text-sm">Fecha: {audit.date}</p>
                      <a
                        href="#"
                        className="text-neon-cyan hover:text-neon-pink transition-colors text-sm mt-2 inline-flex items-center gap-1"
                        onClick={(e) => {
                          e.preventDefault()
                          alert('Descargando auditoría... (simulado)')
                        }}
                      >
                        <Download className="h-4 w-4" />
                        Ver informe completo
                      </a>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default TransparencySection
