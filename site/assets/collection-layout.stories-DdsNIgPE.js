import{j as e}from"./iframe-Sl9476fi.js";import{C as d,a as p}from"./collection-layout-BUcOKzz9.js";import{c as m}from"./createLucideIcon-csgJm7aA.js";import{B as u}from"./button-BdIYt5yg.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./indicator-C-6BDgV7.js";import"./Button-hFmAV1bL.js";import"./useButton-CZCHCmN7.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CGYThbgP.js";import"./useRenderElement-iv3Q1r-a.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BTc7HcIg.js";const y=[["path",{d:"M4.5 3h15",key:"c7n0jr"}],["path",{d:"M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3",key:"m1uhx7"}],["path",{d:"M6 14h12",key:"4cwo0f"}]],l=m("beaker",y),{expect:c,within:h}=__STORYBOOK_MODULE_TEST__,g=e.jsx(u,{emphasis:"primary",children:"Add recipe"}),_=e.jsx("div",{className:"pf-collection-layout-story-results",children:Array.from({length:30},(o,i)=>e.jsxs("div",{className:"pf-collection-layout-story-row",children:["Recipe ",i+1]},i))}),s="A very long recipe collection name ".repeat(4).trim(),A={title:"Design System Package/Layouts/CollectionLayout",component:d,parameters:{layout:"fullscreen",controls:{include:["title","description","actions"]}},args:{icon:l,title:"Recipes",description:"All recipes in this project",actions:"button",children:_},argTypes:{title:{control:"text"},description:{control:"text"},actions:{control:"inline-radio",options:["none","button"],mapping:{none:void 0,button:g}}},decorators:[o=>e.jsx("div",{className:"pf-collection-layout-story-frame",children:e.jsx(o,{})})]},r={},a={args:{title:s,description:s}},n={decorators:[o=>e.jsx("div",{className:"pf-collection-layout-story-narrow",children:e.jsx(o,{})})]},t={render:()=>e.jsxs("div",{className:"pf-collection-layout__heading",children:[e.jsx(p,{icon:l}),e.jsx("h1",{className:"pf-collection-layout__title",children:"Oat drink"})]}),play:async({canvasElement:o})=>{await c(h(o).getByRole("heading",{name:"Oat drink"})).toBeVisible(),await c(o.querySelector(".pf-collection-layout__icon")).toHaveAttribute("aria-hidden","true")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source},description:{story:"The same decorative identity used in collection and resource detail headers.",...t.parameters?.docs?.description}}};const E=["Playground","LongContent","Narrow","HeadingIcon"];export{t as HeadingIcon,a as LongContent,n as Narrow,r as Playground,E as __namedExportsOrder,A as default};
