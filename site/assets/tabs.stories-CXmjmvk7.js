import{j as e,r as d}from"./iframe-CdpVN9wH.js";import{T as i,a as l,b as r,c as a}from"./tabs-BFZPPqJA.js";import{G as p}from"./git-branch-BPuWLWeV.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-DiJlcmZS.js";import"./indicator-D72TAh4m.js";import"./TabsList-DnOL65RJ.js";import"./useControlled-CEKJdWer.js";import"./useIsoLayoutEffect-BtsMIpbh.js";import"./useRenderElement-DBh3SJYf.js";import"./CompositeList-aa20UpiI.js";import"./useCompositeListItem-BVsp4Fzc.js";import"./reason-parts-DttQ9hEZ.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-C5fFcxg3.js";import"./CompositeRoot-B7iEcCSb.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-Z0J-omoZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-HpO7snNv.js";import"./useCompositeItem-dAgTLKyW.js";import"./inertValue-DnvTc3gj.js";import"./useOpenChangeComplete-Dte5zK-w.js";import"./index-JkNnwkWU.js";import"./index-xvxIdIPZ.js";import"./useAnimationFrame-B1dn9ajy.js";import"./useOnMount-wFzcsaiJ.js";import"./useTransitionStatus-DHSE8NxT.js";import"./createLucideIcon-Bx4kiNr9.js";const J={title:"Design System Package/Tabs",component:i,parameters:{controls:{include:["appearance","defaultValue"]}},args:{appearance:"pill",defaultValue:"overview"},argTypes:{appearance:{control:"inline-radio",options:["pill","underline","underline-strong"]},defaultValue:{control:"select",options:["overview","nutrition","costs"]}},render:s=>e.jsxs(i,{...s,children:[e.jsxs(l,{"aria-label":"Recipe sections",children:[e.jsx(r,{value:"overview",children:"Overview"}),e.jsx(r,{value:"nutrition",children:"Nutrition"}),e.jsx(r,{value:"costs",children:"Costs"})]}),e.jsx(a,{value:"overview",children:"Recipe summary"}),e.jsx(a,{value:"nutrition",children:"Nutrition information"}),e.jsx(a,{value:"costs",children:"Cost breakdown"})]},String(s.defaultValue))},t={},o={render:s=>e.jsx("div",{className:"pf-tabs-story-stack",children:["pill","underline","underline-strong"].map(c=>d.createElement(i,{...s,key:c,appearance:c,defaultValue:"overview"},e.jsxs(l,{"aria-label":`${c} tabs`,children:[e.jsx(r,{value:"overview",children:"Overview"}),e.jsx(r,{value:"nutrition",children:"Nutrition"}),e.jsx(r,{value:"costs",disabled:!0,children:"Costs"})]}),e.jsx(a,{value:"overview",children:"Recipe summary"}),e.jsx(a,{value:"nutrition",children:"Nutrition information"})))})},n={render:()=>e.jsxs(i,{appearance:"underline-strong",defaultValue:"workbench",children:[e.jsxs(l,{fullWidth:!0,"aria-label":"Project areas",children:[e.jsx(r,{value:"overview",children:"Overview"}),e.jsx(r,{value:"workbench",indicator:6,children:"Workbench"}),e.jsx(r,{value:"knowledge",indicator:3,children:"Knowledge"})]}),e.jsx(a,{value:"overview",children:"Project overview"}),e.jsx(a,{value:"workbench",children:e.jsxs(i,{appearance:"filled-pill",intent:"secondary",defaultValue:"concepts",children:[e.jsxs(l,{"aria-label":"Project stages",children:[e.jsx(r,{value:"concepts",indicator:4,children:"Concepts"}),e.jsx(r,{value:"recipes",indicator:2,children:"Recipes"}),e.jsx(r,{value:"goods",indicator:"0",children:"Finished Goods"}),e.jsx(r,{value:"lineage",iconOnly:!0,leadingIcon:e.jsx(p,{}),"aria-label":"Lineage"})]}),e.jsx(a,{value:"concepts",children:"Project concepts"}),e.jsx(a,{value:"recipes",children:"Project recipes"}),e.jsx(a,{value:"goods",children:"Finished goods"}),e.jsx(a,{value:"lineage",children:"Project lineage"})]})}),e.jsx(a,{value:"knowledge",children:"Project knowledge"})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-tabs-story-stack">
      {(["pill", "underline", "underline-strong"] as const).map(appearance => <Tabs {...args} key={appearance} appearance={appearance} defaultValue="overview">
            <TabsList aria-label={\`\${appearance} tabs\`}>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
              <TabsTrigger value="costs" disabled>
                Costs
              </TabsTrigger>
            </TabsList>
            <TabsContent value="overview">Recipe summary</TabsContent>
            <TabsContent value="nutrition">Nutrition information</TabsContent>
          </Tabs>)}
    </div>
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <Tabs appearance="underline-strong" defaultValue="workbench">
      <TabsList fullWidth aria-label="Project areas">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="workbench" indicator={6}>
          Workbench
        </TabsTrigger>
        <TabsTrigger value="knowledge" indicator={3}>
          Knowledge
        </TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Project overview</TabsContent>
      <TabsContent value="workbench">
        <Tabs appearance="filled-pill" intent="secondary" defaultValue="concepts">
          <TabsList aria-label="Project stages">
            <TabsTrigger value="concepts" indicator={4}>
              Concepts
            </TabsTrigger>
            <TabsTrigger value="recipes" indicator={2}>
              Recipes
            </TabsTrigger>
            <TabsTrigger value="goods" indicator="0">
              Finished Goods
            </TabsTrigger>
            <TabsTrigger value="lineage" iconOnly leadingIcon={<GitBranch />} aria-label="Lineage" />
          </TabsList>
          <TabsContent value="concepts">Project concepts</TabsContent>
          <TabsContent value="recipes">Project recipes</TabsContent>
          <TabsContent value="goods">Finished goods</TabsContent>
          <TabsContent value="lineage">Project lineage</TabsContent>
        </Tabs>
      </TabsContent>
      <TabsContent value="knowledge">Project knowledge</TabsContent>
    </Tabs>
}`,...n.parameters?.docs?.source},description:{story:"Review the full-width rule, quiet counts and filled stage controls in either theme.",...n.parameters?.docs?.description}}};const M=["Playground","Appearances","ProjectNavigation"];export{o as Appearances,t as Playground,n as ProjectNavigation,M as __namedExportsOrder,J as default};
