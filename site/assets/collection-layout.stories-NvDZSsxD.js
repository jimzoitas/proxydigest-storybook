import{j as e}from"./iframe-fGB-zvpx.js";import{C as d,a as p}from"./collection-layout-DO4CXnQ7.js";import{B as l}from"./beaker-zRRbEubD.js";import{B as m}from"./button--O1motN2.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./page-header-surface-Bz1KClhH.js";import"./useRender-BnkXIJki.js";import"./useRenderElement-CdGnls0R.js";import"./createLucideIcon-Dw-3MeJl.js";import"./indicator-o5e_GW0t.js";import"./Button-CXhSmY8P.js";import"./useButton-BvMrkGKj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-7FqOw3na.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DVpeth2h.js";const{expect:s,within:u}=__STORYBOOK_MODULE_TEST__,y=e.jsx(m,{emphasis:"primary",children:"Add recipe"}),g=e.jsx("div",{className:"pf-collection-layout-story-results",children:Array.from({length:30},(o,i)=>e.jsxs("div",{className:"pf-collection-layout-story-row",children:["Recipe ",i+1]},i))}),c="A very long recipe collection name ".repeat(4).trim(),H={title:"Design System Package/Layouts/CollectionLayout",component:d,parameters:{layout:"fullscreen",controls:{include:["title","description","actions","headerSurface"]}},args:{icon:l,title:"Recipes",headerSurface:"mesh",description:"All recipes in this project",actions:"button",children:g},argTypes:{title:{control:"text"},description:{control:"text"},headerSurface:{control:"inline-radio",options:["plain","mesh"]},actions:{control:"inline-radio",options:["none","button"],mapping:{none:void 0,button:y}}},decorators:[o=>e.jsx("div",{className:"pf-collection-layout-story-frame",children:e.jsx(o,{})})]},r={},a={args:{title:c,description:c}},n={decorators:[o=>e.jsx("div",{className:"pf-collection-layout-story-narrow",children:e.jsx(o,{})})]},t={render:()=>e.jsxs("div",{className:"pf-collection-layout__heading",children:[e.jsx(p,{icon:l}),e.jsx("h1",{className:"pf-collection-layout__title",children:"Oat drink"})]}),play:async({canvasElement:o})=>{await s(u(o).getByRole("heading",{name:"Oat drink"})).toBeVisible(),await s(o.querySelector(".pf-collection-layout__icon")).toHaveAttribute("aria-hidden","true")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    title: longText,
    description: longText
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div className="pf-collection-layout-story-narrow">
        <Story />
      </div>]
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source},description:{story:"The same decorative identity used in collection and resource detail headers.",...t.parameters?.docs?.description}}};const L=["Playground","LongContent","Narrow","HeadingIcon"];export{t as HeadingIcon,a as LongContent,n as Narrow,r as Playground,L as __namedExportsOrder,H as default};
