import{j as e}from"./iframe-BcOYpcWY.js";import{a as x,b as y,C as j}from"./collection-layout-Cpjhghtr.js";import{B as h}from"./button-Zkd6m1Se.js";import{P as f}from"./plus-DcekrBpH.js";import{L as w}from"./layers-DnGHB2aH.js";import{B as b}from"./beaker-fz9t-Etr.js";import"./preload-helper-PPVm8Dsz.js";import"./page-header-surface-DDGbt7Jk.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./useRender-B_pNanPG.js";import"./useRenderElement-DyMwniRW.js";import"./icon-Bbxosy55.js";import"./text-BvWowrK1.js";import"./tooltip-B2FY7A_v.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-C9aMKk2c.js";import"./ReactStore-Csl9-1MM.js";import"./index-BwTSj64y.js";import"./index-BWR1lI4J.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dvg5ymzG.js";import"./useIsoLayoutEffect-BZQ-c3vJ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Bnar46uV.js";import"./with-selector-BZvk9BQk.js";import"./FloatingRootStore-Dd55KYar.js";import"./useOpenChangeComplete-CGuSsvzL.js";import"./useAnimationFrame-2IxUcZnP.js";import"./useOnMount-DkTDPH5D.js";import"./useTimeout-8I7vJMK6.js";import"./useTransitionStatus-BWwT8Lu0.js";import"./store-CUQHF11P.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CP3rzHTb.js";import"./useBaseUiId-DGXb0Vn4.js";import"./safePolygon-ChhNc8au.js";import"./useFocus-BPCOkfeE.js";import"./usePopupHandleStore-B9fPA1iS.js";import"./FloatingPortalLite-Bn3bjLaF.js";import"./usePositioner-CabYmxpa.js";import"./DirectionContext-DZu-9df0.js";import"./indicator-CS4cdNbV.js";import"./Button-DGZVPaVi.js";import"./useButton-3Uf1TgzP.js";import"./loader-circle-BfifObJd.js";import"./createLucideIcon-oqhuIa7W.js";const{expect:a,within:m}=__STORYBOOK_MODULE_TEST__,B=e.jsxs(h,{size:"medium",emphasis:"primary",children:[e.jsx(f,{"aria-hidden":"true"}),"Add recipe"]}),u={recipes:"Recipes",equipment:"Equipment",facilities:"Facilities",images:"Images",documents:"Documents",manufacturers:"Co-Manufacturers",suppliers:"Suppliers",products:"All finished goods",projects:"Projects",ingredients:"Ingredients",concepts:"Concepts",specs:"Target specs",chats:"Chat history",settings:"Settings",members:"Members",almond:"Almonds, whole"},v=e.jsx("div",{className:"pf-collection-layout-story-results",children:Array.from({length:30},(t,o)=>e.jsxs("div",{className:"pf-collection-layout-story-row",children:["Recipe ",o+1]},o))}),g="A very long recipe collection name ".repeat(4).trim(),be={title:"Design System Package/Layouts/CollectionLayout",component:x,parameters:{layout:"fullscreen",controls:{include:["icon","title","description","actions","headerSurface"]}},args:{icon:"recipes",title:"Recipes",headerSurface:"mesh",description:"All recipes in this project",actions:"button",children:v},argTypes:{icon:{control:"select",options:Object.keys(u)},title:{control:"text"},description:{control:"text"},headerSurface:{control:"inline-radio",options:["plain","mesh"]},actions:{control:"inline-radio",options:["none","button"],mapping:{none:void 0,button:B}}},decorators:[t=>e.jsx("div",{className:"pf-collection-layout-story-frame",children:e.jsx(t,{})})]},l={play:async({canvasElement:t})=>{const o=m(t);await a(o.getByRole("heading",{level:1})).toBeVisible(),await a(t.querySelector("[data-pictogram]")).toHaveAttribute("aria-hidden","true")}},r={render:()=>e.jsx("div",{className:"pf-collection-layout-story-pictograms",children:Object.keys(u).map(t=>e.jsxs("div",{className:"pf-collection-layout-story-identity",children:[e.jsx(y,{icon:t}),e.jsx("span",{children:u[t]})]},t))})},i={render:()=>e.jsx(j,{appearance:"docked",icon:"projects",dockedIcon:w,title:"Projects",description:"Organize and manage your formulation projects",actions:e.jsxs(h,{size:"small",children:[e.jsx(f,{"aria-hidden":"true"}),"Add Project"]})}),play:async({canvasElement:t})=>{const o=m(t);await a(o.getByRole("heading",{name:"Projects"})).toBeVisible(),await a(o.queryByText("Organize and manage your formulation projects")).not.toBeInTheDocument(),await a(o.getByRole("button",{name:"Add Project"})).toBeEnabled()}},d={args:{title:g,description:g}},p={decorators:[t=>e.jsx("div",{className:"pf-collection-layout-story-narrow",children:e.jsx(t,{})})]},s={render:()=>e.jsxs("div",{className:"pf-collection-layout__heading",children:[e.jsx(y,{icon:b}),e.jsx("h1",{className:"pf-collection-layout__title",children:"Oat drink"})]}),play:async({canvasElement:t})=>{await a(m(t).getByRole("heading",{name:"Oat drink"})).toBeVisible(),await a(t.querySelector(".pf-collection-layout__icon")).toHaveAttribute("aria-hidden","true")}},n={render:()=>e.jsxs("div",{className:"pf-collection-layout-story-identity",children:[e.jsx(y,{icon:"products",src:"data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'><rect width='60' height='60' fill='#fbeac4'/><path d='M28 18Q38 1 54 7Q48 23 28 18Z' fill='#4a845b'/><circle cx='29' cy='34' r='21' fill='#ed8823'/><circle cx='29' cy='34' r='18' fill='#fff4cc'/><circle cx='29' cy='34' r='16' fill='#ffb73b'/></svg>"),alt:"Orange slice"}),e.jsx("h1",{className:"pf-collection-layout__title",children:"Citrus oat drink"})]}),play:async({canvasElement:t})=>{await a(m(t).getByRole("img",{name:"Orange slice"})).toBeVisible()}},c={args:{children:e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"pf-collection-layout-story-summary",children:"30 recipes in this project"}),v]})}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", {
      level: 1
    })).toBeVisible();
    await expect(canvasElement.querySelector("[data-pictogram]")).toHaveAttribute("aria-hidden", "true");
  }
}`,...l.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-collection-layout-story-pictograms">
      {(Object.keys(pictograms) as CollectionPictogramName[]).map(icon => <div className="pf-collection-layout-story-identity" key={icon}>
          <CollectionHeadingIcon icon={icon} />
          <span>{pictograms[icon]}</span>
        </div>)}
    </div>
}`,...r.parameters?.docs?.source},description:{story:"Every decorative identity is paired with visible text. The square follows the combined line heights.",...r.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source},description:{story:"A host that already owns its list scroller can render the same header on its own.",...i.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: longText,
    description: longText
  }
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div className="pf-collection-layout-story-narrow">
        <Story />
      </div>]
}`,...p.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source},description:{story:"Muted screen metadata and its divider stay outside nested component styles.",...c.parameters?.docs?.description}}};const Be=["Playground","CollectionPictograms","DockedHeader","LongContent","Narrow","HeadingIcon","RecordImage","ScreenDetails"];export{r as CollectionPictograms,i as DockedHeader,s as HeadingIcon,d as LongContent,p as Narrow,l as Playground,n as RecordImage,c as ScreenDetails,Be as __namedExportsOrder,be as default};
