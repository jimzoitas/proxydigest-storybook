import{j as e}from"./iframe-D-7bNzFQ.js";import{a as x,b as y,C as j}from"./collection-layout-DEZNHqUf.js";import{B as h}from"./button-CaZ28yUb.js";import{P as f}from"./plus-TeuVhc_w.js";import{L as w}from"./layers-CegLp9cV.js";import{B as b}from"./beaker-Do3HTj94.js";import"./preload-helper-PPVm8Dsz.js";import"./page-header-surface-q077nDzg.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./useRender-84WCNqX4.js";import"./useRenderElement-DZvVul5M.js";import"./icon-DLhRRibV.js";import"./text-DzIlQcRs.js";import"./tooltip--8O6cDeK.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DLRnNgFH.js";import"./ReactStore-Bk2TYOsI.js";import"./index-Q_wDmxOh.js";import"./index-BTfDaife.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CEISLJPp.js";import"./useIsoLayoutEffect-B-YYriIZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DC3BF6aX.js";import"./with-selector-BiZI3JDW.js";import"./FloatingRootStore-CNGz27Ui.js";import"./useOpenChangeComplete-B-hid6yJ.js";import"./useAnimationFrame-i1sXnJGl.js";import"./useOnMount-CX_fv4g4.js";import"./useTimeout-AFqO6kWS.js";import"./useTransitionStatus-DQ4zB358.js";import"./store-hl5H9Bky.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C1TJ-IiA.js";import"./useBaseUiId-wX45ayG6.js";import"./safePolygon-Dlgv2jT5.js";import"./useFocus-Bz8EPw-T.js";import"./usePopupHandleStore-eGZD_b0j.js";import"./FloatingPortalLite-B2JLTiCe.js";import"./usePositioner-BWW0UJjz.js";import"./DirectionContext-DFGte4C7.js";import"./indicator-Di6VtI1f.js";import"./Button-riEBxgSm.js";import"./useButton-CynFp1VN.js";import"./loader-circle-DEQQn7Lk.js";import"./createLucideIcon-DlZ9xp8i.js";const{expect:a,within:m}=__STORYBOOK_MODULE_TEST__,B=e.jsxs(h,{size:"medium",emphasis:"primary",children:[e.jsx(f,{"aria-hidden":"true"}),"Add recipe"]}),u={recipes:"Recipes",equipment:"Equipment",facilities:"Facilities",images:"Images",documents:"Documents",manufacturers:"Co-Manufacturers",suppliers:"Suppliers",products:"All finished goods",projects:"Projects",ingredients:"Ingredients",concepts:"Concepts",specs:"Target specs",chats:"Chat history",settings:"Settings",members:"Members",almond:"Almonds, whole"},v=e.jsx("div",{className:"pf-collection-layout-story-results",children:Array.from({length:30},(t,o)=>e.jsxs("div",{className:"pf-collection-layout-story-row",children:["Recipe ",o+1]},o))}),g="A very long recipe collection name ".repeat(4).trim(),be={title:"Design System Package/Layouts/CollectionLayout",component:x,parameters:{layout:"fullscreen",controls:{include:["icon","title","description","actions","headerSurface"]}},args:{icon:"recipes",title:"Recipes",headerSurface:"mesh",description:"All recipes in this project",actions:"button",children:v},argTypes:{icon:{control:"select",options:Object.keys(u)},title:{control:"text"},description:{control:"text"},headerSurface:{control:"inline-radio",options:["plain","mesh"]},actions:{control:"inline-radio",options:["none","button"],mapping:{none:void 0,button:B}}},decorators:[t=>e.jsx("div",{className:"pf-collection-layout-story-frame",children:e.jsx(t,{})})]},l={play:async({canvasElement:t})=>{const o=m(t);await a(o.getByRole("heading",{level:1})).toBeVisible(),await a(t.querySelector("[data-pictogram]")).toHaveAttribute("aria-hidden","true")}},r={render:()=>e.jsx("div",{className:"pf-collection-layout-story-pictograms",children:Object.keys(u).map(t=>e.jsxs("div",{className:"pf-collection-layout-story-identity",children:[e.jsx(y,{icon:t}),e.jsx("span",{children:u[t]})]},t))})},i={render:()=>e.jsx(j,{appearance:"docked",icon:"projects",dockedIcon:w,title:"Projects",description:"Organize and manage your formulation projects",actions:e.jsxs(h,{size:"small",children:[e.jsx(f,{"aria-hidden":"true"}),"Add Project"]})}),play:async({canvasElement:t})=>{const o=m(t);await a(o.getByRole("heading",{name:"Projects"})).toBeVisible(),await a(o.queryByText("Organize and manage your formulation projects")).not.toBeInTheDocument(),await a(o.getByRole("button",{name:"Add Project"})).toBeEnabled()}},d={args:{title:g,description:g}},p={decorators:[t=>e.jsx("div",{className:"pf-collection-layout-story-narrow",children:e.jsx(t,{})})]},s={render:()=>e.jsxs("div",{className:"pf-collection-layout__heading",children:[e.jsx(y,{icon:b}),e.jsx("h1",{className:"pf-collection-layout__title",children:"Oat drink"})]}),play:async({canvasElement:t})=>{await a(m(t).getByRole("heading",{name:"Oat drink"})).toBeVisible(),await a(t.querySelector(".pf-collection-layout__icon")).toHaveAttribute("aria-hidden","true")}},n={render:()=>e.jsxs("div",{className:"pf-collection-layout-story-identity",children:[e.jsx(y,{icon:"products",src:"data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'><rect width='60' height='60' fill='#fbeac4'/><path d='M28 18Q38 1 54 7Q48 23 28 18Z' fill='#4a845b'/><circle cx='29' cy='34' r='21' fill='#ed8823'/><circle cx='29' cy='34' r='18' fill='#fff4cc'/><circle cx='29' cy='34' r='16' fill='#ffb73b'/></svg>"),alt:"Orange slice"}),e.jsx("h1",{className:"pf-collection-layout__title",children:"Citrus oat drink"})]}),play:async({canvasElement:t})=>{await a(m(t).getByRole("img",{name:"Orange slice"})).toBeVisible()}},c={args:{children:e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"pf-collection-layout-story-summary",children:"30 recipes in this project"}),v]})}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
