import{j as e}from"./iframe-BJPhTSVj.js";import{C as f,a as u,b as v}from"./collection-layout-iSDcSKPe.js";import{B as g}from"./button-OjsZkeGB.js";import{P as h}from"./plus-C5Iqh6sy.js";import{L as x}from"./layers-CE0P9i7B.js";import{B as j}from"./beaker-B2qC4EJw.js";import"./preload-helper-PPVm8Dsz.js";import"./page-header-surface-TlBW9byC.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./useRender-Cs-Hjgoe.js";import"./useRenderElement-C3-wVARa.js";import"./icon-CWZdx1Jj.js";import"./text-69VwHKaH.js";import"./tooltip-CubI6Q_3.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BVVNTlo_.js";import"./ReactStore-CU6rNl4v.js";import"./index-Cwryxs7i.js";import"./index-Dw4PVXox.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-AyFcZmhC.js";import"./useIsoLayoutEffect-oPjJkccr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BX9w6pgK.js";import"./with-selector-tnsxTcxS.js";import"./FloatingRootStore-CO-ezAg_.js";import"./useOpenChangeComplete-CIZis-_p.js";import"./useAnimationFrame-DSEFFSA4.js";import"./useOnMount-Dxorz7qB.js";import"./useTimeout-BChmvQ44.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C3AGCTBL.js";import"./store-CrTFbota.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DU5ViY2x.js";import"./useBaseUiId-BDhvD_JV.js";import"./safePolygon-1RJdt3bi.js";import"./useFocus-DKQPRMwK.js";import"./usePopupHandleStore-BjSNhxX6.js";import"./FloatingPortalLite-aCBjGBjr.js";import"./usePositioner-QTRGItTu.js";import"./DirectionContext-ByosEJuG.js";import"./indicator-Cz0Zr-X1.js";import"./Button-BLN0ALyu.js";import"./useButton-DXs3YpkN.js";import"./loader-circle-DBaXsoiy.js";import"./createLucideIcon-CH0PnAE3.js";const{expect:a,within:p}=__STORYBOOK_MODULE_TEST__,w=e.jsxs(g,{size:"medium",emphasis:"primary",children:[e.jsx(h,{"aria-hidden":"true"}),"Add recipe"]}),m={recipes:"Recipes",equipment:"Equipment",facilities:"Facilities",documents:"Documents",manufacturers:"Co-Manufacturers",suppliers:"Suppliers",products:"All finished goods",projects:"Projects",ingredients:"Ingredients",concepts:"Concepts",specs:"Target specs",chats:"Chat history",settings:"Settings",members:"Members",almond:"Almonds, whole"},b=e.jsx("div",{className:"pf-collection-layout-story-results",children:Array.from({length:30},(t,o)=>e.jsxs("div",{className:"pf-collection-layout-story-row",children:["Recipe ",o+1]},o))}),y="A very long recipe collection name ".repeat(4).trim(),be={title:"Design System Package/Layouts/CollectionLayout",component:f,parameters:{layout:"fullscreen",controls:{include:["icon","title","description","actions","headerSurface"]}},args:{icon:"recipes",title:"Recipes",headerSurface:"mesh",description:"All recipes in this project",actions:"button",children:b},argTypes:{icon:{control:"select",options:Object.keys(m)},title:{control:"text"},description:{control:"text"},headerSurface:{control:"inline-radio",options:["plain","mesh"]},actions:{control:"inline-radio",options:["none","button"],mapping:{none:void 0,button:w}}},decorators:[t=>e.jsx("div",{className:"pf-collection-layout-story-frame",children:e.jsx(t,{})})]},c={play:async({canvasElement:t})=>{const o=p(t);await a(o.getByRole("heading",{level:1})).toBeVisible(),await a(t.querySelector("[data-pictogram]")).toHaveAttribute("aria-hidden","true")}},r={render:()=>e.jsx("div",{className:"pf-collection-layout-story-pictograms",children:Object.keys(m).map(t=>e.jsxs("div",{className:"pf-collection-layout-story-identity",children:[e.jsx(u,{icon:t}),e.jsx("span",{children:m[t]})]},t))})},i={render:()=>e.jsx(v,{appearance:"docked",icon:"projects",dockedIcon:x,title:"Projects",description:"Organize and manage your formulation projects",actions:e.jsxs(g,{size:"small",children:[e.jsx(h,{"aria-hidden":"true"}),"Add Project"]})}),play:async({canvasElement:t})=>{const o=p(t);await a(o.getByRole("heading",{name:"Projects"})).toBeVisible(),await a(o.queryByText("Organize and manage your formulation projects")).not.toBeInTheDocument(),await a(o.getByRole("button",{name:"Add Project"})).toBeEnabled()}},l={args:{title:y,description:y}},d={decorators:[t=>e.jsx("div",{className:"pf-collection-layout-story-narrow",children:e.jsx(t,{})})]},n={render:()=>e.jsxs("div",{className:"pf-collection-layout__heading",children:[e.jsx(u,{icon:j}),e.jsx("h1",{className:"pf-collection-layout__title",children:"Oat drink"})]}),play:async({canvasElement:t})=>{await a(p(t).getByRole("heading",{name:"Oat drink"})).toBeVisible(),await a(t.querySelector(".pf-collection-layout__icon")).toHaveAttribute("aria-hidden","true")}},s={render:()=>e.jsxs("div",{className:"pf-collection-layout-story-identity",children:[e.jsx(u,{icon:"products",src:"data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'><rect width='60' height='60' fill='#fbeac4'/><path d='M28 18Q38 1 54 7Q48 23 28 18Z' fill='#4a845b'/><circle cx='29' cy='34' r='21' fill='#ed8823'/><circle cx='29' cy='34' r='18' fill='#fff4cc'/><circle cx='29' cy='34' r='16' fill='#ffb73b'/></svg>"),alt:"Orange slice"}),e.jsx("h1",{className:"pf-collection-layout__title",children:"Citrus oat drink"})]}),play:async({canvasElement:t})=>{await a(p(t).getByRole("img",{name:"Orange slice"})).toBeVisible()}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", {
      level: 1
    })).toBeVisible();
    await expect(canvasElement.querySelector("[data-pictogram]")).toHaveAttribute("aria-hidden", "true");
  }
}`,...c.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source},description:{story:"A host that already owns its list scroller can render the same header on its own.",...i.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    title: longText,
    description: longText
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div className="pf-collection-layout-story-narrow">
        <Story />
      </div>]
}`,...d.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source},description:{story:"The same decorative identity used in collection and resource detail headers.",...n.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:"A record image uses the same square as its named fallback.",...s.parameters?.docs?.description}}};const Be=["Playground","CollectionPictograms","DockedHeader","LongContent","Narrow","HeadingIcon","RecordImage"];export{r as CollectionPictograms,i as DockedHeader,n as HeadingIcon,l as LongContent,d as Narrow,c as Playground,s as RecordImage,Be as __namedExportsOrder,be as default};
