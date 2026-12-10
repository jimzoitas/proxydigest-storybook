import{j as e,r as j}from"./iframe-DWzZ4I_g.js";import{T as s,a as p,b as a,c as n}from"./tabs-DVG26K4R.js";import{G as x}from"./git-branch-BG9i-2Bg.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-CHyDNoYv.js";import"./indicator-CKvTuKEn.js";import"./TabsList-BYzXqdQM.js";import"./useControlled-BXWDzwHI.js";import"./useIsoLayoutEffect-CoQc9rfd.js";import"./useRenderElement-CHssZ2En.js";import"./CompositeList-CjD4kZ-A.js";import"./useCompositeListItem-OexessIL.js";import"./reason-parts-CXrP1_x9.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-RPHXpUwV.js";import"./CompositeRoot-B2oxFHGm.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-C6I8kZEB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-BWvz-n7d.js";import"./useCompositeItem-BPqS30dP.js";import"./inertValue-Cf0V5q71.js";import"./useOpenChangeComplete-Ccz5k5lT.js";import"./index-B8l6i4nw.js";import"./index-BbXN1S5i.js";import"./useAnimationFrame-C_uysv3Z.js";import"./useOnMount-CSpail8G.js";import"./useTransitionStatus-Br2JpFie.js";import"./createLucideIcon-p_oPl-K8.js";const{expect:T,userEvent:C,within:m}=__STORYBOOK_MODULE_TEST__,ie={title:"Design System Package/Tabs",component:s,parameters:{controls:{include:["appearance","defaultValue"]}},args:{appearance:"pill",defaultValue:"overview"},argTypes:{appearance:{control:"inline-radio",options:["pill","underline","underline-strong"]},defaultValue:{control:"select",options:["overview","nutrition","costs"]}},render:t=>e.jsxs(s,{...t,children:[e.jsxs(p,{"aria-label":"Recipe sections",children:[e.jsx(a,{value:"overview",children:"Overview"}),e.jsx(a,{value:"nutrition",children:"Nutrition"}),e.jsx(a,{value:"costs",children:"Costs"})]}),e.jsx(n,{value:"overview",children:"Recipe summary"}),e.jsx(n,{value:"nutrition",children:"Nutrition information"}),e.jsx(n,{value:"costs",children:"Cost breakdown"})]},String(t.defaultValue))},c={},d={render:t=>e.jsx("div",{className:"pf-tabs-story-stack",children:["pill","underline","underline-strong"].map(i=>j.createElement(s,{...t,key:i,appearance:i,defaultValue:"overview"},e.jsxs(p,{"aria-label":`${i} tabs`,children:[e.jsx(a,{value:"overview",children:"Overview"}),e.jsx(a,{value:"nutrition",children:"Nutrition"}),e.jsx(a,{value:"costs",disabled:!0,children:"Costs"})]}),e.jsx(n,{value:"overview",children:"Recipe summary"}),e.jsx(n,{value:"nutrition",children:"Nutrition information"})))})},r={render:()=>e.jsxs(s,{appearance:"underline-strong",defaultValue:"workbench",children:[e.jsxs(p,{fullWidth:!0,"aria-label":"Project areas",children:[e.jsx(a,{value:"overview",children:"Overview"}),e.jsx(a,{value:"workbench",indicator:6,children:"Workbench"}),e.jsx(a,{value:"knowledge",indicator:3,children:"Knowledge"})]}),e.jsx(n,{value:"overview",children:"Project overview"}),e.jsx(n,{value:"workbench",children:e.jsxs(s,{appearance:"filled-pill",intent:"secondary",defaultValue:"concepts",children:[e.jsxs(p,{"aria-label":"Project stages",children:[e.jsx(a,{value:"concepts",indicator:4,children:"Concepts"}),e.jsx(a,{value:"recipes",indicator:2,children:"Recipes"}),e.jsx(a,{value:"goods",indicator:"0",children:"Finished Goods"}),e.jsx(a,{value:"lineage",iconOnly:!0,leadingIcon:e.jsx(x,{}),"aria-label":"Lineage"})]}),e.jsx(n,{value:"concepts",children:"Project concepts"}),e.jsx(n,{value:"recipes",children:"Project recipes"}),e.jsx(n,{value:"goods",children:"Finished goods"}),e.jsx(n,{value:"lineage",children:"Project lineage"})]})}),e.jsx(n,{value:"knowledge",children:"Project knowledge"})]}),play:async({canvasElement:t})=>{const i=m(t),g=m(i.getByRole("tablist",{name:"Project stages"})),b=g.getAllByRole("tab");await t.ownerDocument.fonts?.ready;const v=()=>b.map(u=>{const{x:l,width:h}=u.getBoundingClientRect();return[l-b[0].getBoundingClientRect().x,h]}),w=v(),o=async u=>{const l=g.getByRole("tab",{name:u});await C.click(l),await T(l).toHaveAttribute("aria-selected","true"),await T(v()).toEqual(w)};await o(/^Recipes/),await o(/^Finished Goods/),await o(/^Lineage/),await o(/^Concepts/)}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
    </Tabs>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const stages = within(canvas.getByRole("tablist", {
      name: "Project stages"
    }));
    const tabs = stages.getAllByRole("tab");
    await canvasElement.ownerDocument.fonts?.ready;
    const positions = () => tabs.map(tab => {
      const {
        x,
        width
      } = tab.getBoundingClientRect();
      return [x - tabs[0].getBoundingClientRect().x, width];
    });
    const initial = positions();
    const selectTab = async (name: RegExp) => {
      const tab = stages.getByRole("tab", {
        name
      });
      await userEvent.click(tab);
      await expect(tab).toHaveAttribute("aria-selected", "true");
      await expect(positions()).toEqual(initial);
    };
    await selectTab(/^Recipes/);
    await selectTab(/^Finished Goods/);
    await selectTab(/^Lineage/);
    await selectTab(/^Concepts/);
  }
}`,...r.parameters?.docs?.source},description:{story:"Review the full-width rule, quiet counts and filled stage controls in either theme.",...r.parameters?.docs?.description}}};const re=["Playground","Appearances","ProjectNavigation"];export{d as Appearances,c as Playground,r as ProjectNavigation,re as __namedExportsOrder,ie as default};
