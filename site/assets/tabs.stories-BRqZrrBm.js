import{j as e,r as y}from"./iframe-D5_-_7b-.js";import{T as o,a as g,b as t,c as a}from"./tabs-nOUZbuOG.js";import{F as T}from"./filter-chip-CxGDfQDd.js";import{G as f}from"./git-branch-DocsSUF1.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-BYxLAn4n.js";import"./indicator-CGf1IFQL.js";import"./TabsList-DDs5mF_k.js";import"./useControlled-q42S5S1s.js";import"./useIsoLayoutEffect-DW-Qtnzg.js";import"./useRenderElement-DizQH-lk.js";import"./CompositeList-DWi2p4Z3.js";import"./useCompositeListItem-BiyfPf-S.js";import"./reason-parts-BcpASX9V.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-CAAr7KqR.js";import"./CompositeRoot-C-ov5Yqc.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-N2ogYsly.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-BYwSUOap.js";import"./useCompositeItem-BhQ2s1jz.js";import"./inertValue-DswLe6_6.js";import"./useOpenChangeComplete-B-z6Gomc.js";import"./index-j_raf0my.js";import"./index-Cg44na39.js";import"./useAnimationFrame-CAmTLbA9.js";import"./useOnMount-BiORA3HB.js";import"./useTransitionStatus-Cz3AhB68.js";/* empty css                     */import"./toggle-DzI1uCND.js";import"./Toggle-CXru_u9s.js";import"./CompositeItem-DQPnaEAL.js";import"./createLucideIcon-DnJSehmv.js";const{expect:d,userEvent:R,within:h}=__STORYBOOK_MODULE_TEST__,ue={title:"Design System Package/Tabs",component:o,parameters:{controls:{include:["appearance","defaultValue"]}},args:{appearance:"pill",defaultValue:"overview"},argTypes:{appearance:{control:"inline-radio",options:["pill","underline","underline-strong"]},defaultValue:{control:"select",options:["overview","nutrition","costs"]}},render:n=>e.jsxs(o,{...n,children:[e.jsxs(g,{"aria-label":"Recipe sections",children:[e.jsx(t,{value:"overview",children:"Overview"}),e.jsx(t,{value:"nutrition",children:"Nutrition"}),e.jsx(t,{value:"costs",children:"Costs"})]}),e.jsx(a,{value:"overview",children:"Recipe summary"}),e.jsx(a,{value:"nutrition",children:"Nutrition information"}),e.jsx(a,{value:"costs",children:"Cost breakdown"})]},String(n.defaultValue))},p={},u={render:n=>e.jsx("div",{className:"pf-tabs-story-stack",children:["pill","underline","underline-strong"].map(r=>y.createElement(o,{...n,key:r,appearance:r,defaultValue:"overview"},e.jsxs(g,{"aria-label":`${r} tabs`,children:[e.jsx(t,{value:"overview",children:"Overview"}),e.jsx(t,{value:"nutrition",children:"Nutrition"}),e.jsx(t,{value:"costs",disabled:!0,children:"Costs"})]}),e.jsx(a,{value:"overview",children:"Recipe summary"}),e.jsx(a,{value:"nutrition",children:"Nutrition information"})))})},i={render:()=>e.jsxs(o,{appearance:"underline-strong",defaultValue:"workbench",children:[e.jsxs(g,{fullWidth:!0,"aria-label":"Project areas",children:[e.jsx(t,{value:"overview",children:"Overview"}),e.jsx(t,{value:"workbench",indicator:6,children:"Workbench"}),e.jsx(t,{value:"knowledge",indicator:3,children:"Knowledge"})]}),e.jsx(a,{value:"overview",children:"Project overview"}),e.jsx(a,{value:"workbench",children:e.jsxs(o,{appearance:"filled-pill",intent:"secondary",defaultValue:"concepts",children:[e.jsxs(g,{"aria-label":"Project stages",children:[e.jsx(t,{value:"concepts",indicator:4,children:"Concepts"}),e.jsx(t,{value:"recipes",indicator:2,children:"Recipes"}),e.jsx(t,{value:"goods",indicator:"0",children:"Finished Goods"}),e.jsx(t,{value:"lineage",iconOnly:!0,leadingIcon:e.jsx(f,{}),"aria-label":"Lineage"})]}),e.jsxs(a,{value:"concepts",children:[e.jsx(T,{pressed:!0,children:"All"})," ",e.jsx(T,{children:"Starred"})]}),e.jsx(a,{value:"recipes",children:"Project recipes"}),e.jsx(a,{value:"goods",children:"Finished goods"}),e.jsx(a,{value:"lineage",children:"Project lineage"})]})}),e.jsx(a,{value:"knowledge",children:"Project knowledge"})]}),play:async({canvasElement:n})=>{const r=h(n),v=h(r.getByRole("tablist",{name:"Project stages"})),s=v.getAllByRole("tab");await n.ownerDocument.fonts?.ready;const m=()=>s.map(b=>{const{x:c,width:x}=b.getBoundingClientRect();return[c-s[0].getBoundingClientRect().x,x]}),w=r.getByRole("button",{name:"All"}),C=r.getByRole("button",{name:"Starred"});await d(getComputedStyle(s[0]).borderTopColor).toBe(getComputedStyle(w).borderTopColor),await d(getComputedStyle(s[1]).borderTopColor).toBe(getComputedStyle(C).borderTopColor);const j=m(),l=async b=>{const c=v.getByRole("tab",{name:b});await R.click(c),await d(c).toHaveAttribute("aria-selected","true"),await d(m()).toEqual(j)};await l(/^Recipes/),await l(/^Finished Goods/),await l(/^Lineage/),await l(/^Concepts/)}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
          <TabsContent value="concepts">
            <FilterChip pressed>All</FilterChip>{" "}
            <FilterChip>Starred</FilterChip>
          </TabsContent>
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
    const selectedChip = canvas.getByRole("button", {
      name: "All"
    });
    const restChip = canvas.getByRole("button", {
      name: "Starred"
    });
    await expect(getComputedStyle(tabs[0]).borderTopColor).toBe(getComputedStyle(selectedChip).borderTopColor);
    await expect(getComputedStyle(tabs[1]).borderTopColor).toBe(getComputedStyle(restChip).borderTopColor);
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
}`,...i.parameters?.docs?.source},description:{story:"Review the full-width rule, quiet counts and filled stage controls in either theme.",...i.parameters?.docs?.description}}};const ge=["Playground","Appearances","ProjectNavigation"];export{u as Appearances,p as Playground,i as ProjectNavigation,ge as __namedExportsOrder,ue as default};
