import{j as e}from"./iframe-CI-6tmy7.js";import{a as x,b as g,C as w}from"./collection-layout-DDpl0or8.js";import{B as h}from"./button-CMatl48S.js";import{P as f}from"./plus-BDBtHtgP.js";import{L as b}from"./layers-mM9uFEd-.js";import{B}from"./beaker-Bhj-byb9.js";import"./preload-helper-PPVm8Dsz.js";import"./page-header-surface-AzdtJRja.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./useRender-DmLkHsaM.js";import"./useRenderElement-D4bmD4Hq.js";import"./icon-BxLJktR6.js";import"./text-kSH68pQr.js";import"./tooltip-CIxrSgxm.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DHdgLXGa.js";import"./ReactStore-DDVyN-JX.js";import"./index-7tBPZH1H.js";import"./index-B4vMJvND.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-P3LH08wZ.js";import"./useIsoLayoutEffect-BTtlGmcF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DAcWubJc.js";import"./with-selector-CH0h2pxX.js";import"./FloatingRootStore-mCdpocp5.js";import"./useOpenChangeComplete--1Kg_pCc.js";import"./useAnimationFrame-Dkh5Ktl4.js";import"./useOnMount-8F79bJUE.js";import"./useTimeout-BOmxoF2O.js";import"./useTransitionStatus-Dy8URyuQ.js";import"./store-CcNt2RWb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DEe__0RY.js";import"./useBaseUiId-JGpKzFHW.js";import"./safePolygon-CcZxyb1J.js";import"./useFocus-B65kpVap.js";import"./usePopupHandleStore-BZ-UbESq.js";import"./FloatingPortalLite-C7F7w10G.js";import"./usePositioner-DgWxjseL.js";import"./DirectionContext-B1Q7bkIg.js";import"./loader-circle-BTNoHK_Z.js";import"./createLucideIcon-BfWibGJW.js";import"./sparkle-DUaITVhZ.js";import"./sparkles-BrEJZtnU.js";import"./indicator-DJUJmpVk.js";import"./Button-CnYsQWay.js";import"./useButton-Ryu_4Gie.js";const{expect:r,within:u}=__STORYBOOK_MODULE_TEST__,S=e.jsxs(h,{size:"medium",emphasis:"primary",children:[e.jsx(f,{"aria-hidden":"true"}),"Add recipe"]}),y={recipes:"Recipes",equipment:"Equipment",facilities:"Facilities",images:"Images",documents:"Documents",manufacturers:"Co-Manufacturers",suppliers:"Suppliers",products:"All finished goods",projects:"Projects",ingredients:"Ingredients",concepts:"Concepts",specs:"Target specs",chats:"Chat history",settings:"Settings",members:"Members",almond:"Almonds, whole"},j=e.jsx("div",{className:"pf-collection-layout-story-results","data-collection-viewport":"",children:Array.from({length:30},(t,o)=>e.jsxs("div",{className:"pf-collection-layout-story-row",children:["Recipe ",o+1]},o))}),v="A very long recipe collection name ".repeat(4).trim(),_e={title:"Design System Package/Layouts/CollectionLayout",component:x,parameters:{layout:"fullscreen",controls:{include:["icon","title","description","actions","headerSurface"]}},args:{icon:"recipes",title:"Recipes",headerSurface:"mesh",description:"All recipes in this project",actions:"button",children:j},argTypes:{icon:{control:"select",options:Object.keys(y)},title:{control:"text"},description:{control:"text"},headerSurface:{control:"inline-radio",options:["plain","mesh"]},actions:{control:"inline-radio",options:["none","button"],mapping:{none:void 0,button:S}}},decorators:[t=>e.jsx("div",{className:"pf-collection-layout-story-frame",children:e.jsx(t,{})})]},d={play:async({canvasElement:t})=>{const o=u(t);await r(o.getByRole("heading",{level:1})).toBeVisible(),await r(t.querySelector("[data-pictogram]")).toHaveAttribute("aria-hidden","true")}},a={render:()=>e.jsx("div",{className:"pf-collection-layout-story-pictograms",children:Object.keys(y).map(t=>e.jsxs("div",{className:"pf-collection-layout-story-identity",children:[e.jsx(g,{icon:t}),e.jsx("span",{children:y[t]})]},t))})},i={render:()=>e.jsx(w,{appearance:"docked",icon:"projects",dockedIcon:b,title:"Projects",description:"Organize and manage your formulation projects",actions:e.jsxs(h,{size:"small",children:[e.jsx(f,{"aria-hidden":"true"}),"Add Project"]})}),play:async({canvasElement:t})=>{const o=u(t);await r(o.getByRole("heading",{name:"Projects"})).toBeVisible(),await r(o.queryByText("Organize and manage your formulation projects")).not.toBeInTheDocument(),await r(o.getByRole("button",{name:"Add Project"})).toBeEnabled()}},p={args:{title:v,description:v}},m={decorators:[t=>e.jsx("div",{className:"pf-collection-layout-story-narrow",children:e.jsx(t,{})})]},s={render:()=>e.jsxs("div",{className:"pf-collection-layout__heading",children:[e.jsx(g,{icon:B}),e.jsx("h1",{className:"pf-collection-layout__title",children:"Oat drink"})]}),play:async({canvasElement:t})=>{await r(u(t).getByRole("heading",{name:"Oat drink"})).toBeVisible(),await r(t.querySelector(".pf-collection-layout__icon")).toHaveAttribute("aria-hidden","true")}},n={render:()=>e.jsxs("div",{className:"pf-collection-layout-story-identity",children:[e.jsx(g,{icon:"products",src:"data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'><rect width='60' height='60' fill='#fbeac4'/><path d='M28 18Q38 1 54 7Q48 23 28 18Z' fill='#4a845b'/><circle cx='29' cy='34' r='21' fill='#ed8823'/><circle cx='29' cy='34' r='18' fill='#fff4cc'/><circle cx='29' cy='34' r='16' fill='#ffb73b'/></svg>"),alt:"Orange slice"}),e.jsx("h1",{className:"pf-collection-layout__title",children:"Citrus oat drink"})]}),play:async({canvasElement:t})=>{await r(u(t).getByRole("img",{name:"Orange slice"})).toBeVisible()}},c={args:{children:e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"pf-collection-layout-story-summary",children:"30 recipes in this project"}),j]})}},l={render:t=>e.jsx(x,{...t,headerSurface:"mesh",actions:({docked:o})=>e.jsxs(h,{size:o?"small":"medium",children:[e.jsx(f,{"aria-hidden":"true"}),"Add recipe"]})})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", {
      level: 1
    })).toBeVisible();
    await expect(canvasElement.querySelector("[data-pictogram]")).toHaveAttribute("aria-hidden", "true");
  }
}`,...d.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-collection-layout-story-pictograms">
      {(Object.keys(pictograms) as CollectionPictogramName[]).map(icon => <div className="pf-collection-layout-story-identity" key={icon}>
          <CollectionHeadingIcon icon={icon} />
          <span>{pictograms[icon]}</span>
        </div>)}
    </div>
}`,...a.parameters?.docs?.source},description:{story:"Every decorative identity is paired with visible text. The square follows the combined line heights.",...a.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <CollectionPageHeader appearance="docked" icon="projects" dockedIcon={Layers} title="Projects" description="Organize and manage your formulation projects" actions={<Button size="small">
          <Plus aria-hidden="true" />
          Add Project
        </Button>} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", {
      name: "Projects"
    })).toBeVisible();
    await expect(canvas.queryByText("Organize and manage your formulation projects")).not.toBeInTheDocument();
    await expect(canvas.getByRole("button", {
      name: "Add Project"
    })).toBeEnabled();
  }
}`,...i.parameters?.docs?.source},description:{story:"A host that already owns its list scroller can render the same header on its own.",...i.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    title: longText,
    description: longText
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div className="pf-collection-layout-story-narrow">
        <Story />
      </div>]
}`,...m.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-collection-layout__heading">
      <CollectionHeadingIcon icon={Beaker} />
      <h1 className="pf-collection-layout__title">Oat drink</h1>
    </div>,
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("heading", {
      name: "Oat drink"
    })).toBeVisible();
    await expect(canvasElement.querySelector(".pf-collection-layout__icon")).toHaveAttribute("aria-hidden", "true");
  }
}`,...s.parameters?.docs?.source},description:{story:"The same decorative identity used in collection and resource detail headers.",...s.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-collection-layout-story-identity">
      <CollectionHeadingIcon icon="products" src={"data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'><rect width='60' height='60' fill='#fbeac4'/><path d='M28 18Q38 1 54 7Q48 23 28 18Z' fill='#4a845b'/><circle cx='29' cy='34' r='21' fill='#ed8823'/><circle cx='29' cy='34' r='18' fill='#fff4cc'/><circle cx='29' cy='34' r='16' fill='#ffb73b'/></svg>")} alt="Orange slice" />
      <h1 className="pf-collection-layout__title">Citrus oat drink</h1>
    </div>,
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("img", {
      name: "Orange slice"
    })).toBeVisible();
  }
}`,...n.parameters?.docs?.source},description:{story:"A record image uses the same square as its named fallback.",...n.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <p className="pf-collection-layout-story-summary">
          30 recipes in this project
        </p>
        {results}
      </>
  }
}`,...c.parameters?.docs?.source},description:{story:"Muted screen metadata and its divider stay outside nested component styles.",...c.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => <CollectionLayout {...args} headerSurface="mesh" actions={({
    docked
  }) => <Button size={docked ? "small" : "medium"}>
          <Plus aria-hidden="true" />
          Add recipe
        </Button>} />
}`,...l.parameters?.docs?.source},description:{story:"Scroll the results to compact the header. Return to the top to restore it.",...l.parameters?.docs?.description}}};const ke=["Playground","CollectionPictograms","DockedHeader","LongContent","Narrow","HeadingIcon","RecordImage","ScreenDetails","DockOnScroll"];export{a as CollectionPictograms,l as DockOnScroll,i as DockedHeader,s as HeadingIcon,p as LongContent,m as Narrow,d as Playground,n as RecordImage,c as ScreenDetails,ke as __namedExportsOrder,_e as default};
