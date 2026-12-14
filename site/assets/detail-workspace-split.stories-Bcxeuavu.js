import{j as s}from"./iframe-DPaEzrMo.js";import{D as i}from"./detail-workspace-split-sUkXadXi.js";import{T as p}from"./text-imJTwJpi.js";import{I as c}from"./input-BuOsKT1t.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-CohtxheT.js";import"./react-resizable-panels.browser-DuheR3ZH.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-B5rcB_AL.js";import"./createLucideIcon-BUKqAUcn.js";import"./useRender-BKBvUHTq.js";import"./useRenderElement-CzBTMrVL.js";/* empty css                    */import"./Input-xjqnJlNx.js";import"./useIsoLayoutEffect-rhUGIzHj.js";import"./useTimeout-8HAifabT.js";import"./useOnMount-DD-hxsCY.js";import"./useSetFieldFocused-omHOk2Sp.js";import"./useBaseUiId-B_fGnev6.js";import"./reason-parts-D0OCKYtD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-D8Fa4_kB.js";const{expect:o,within:m}=__STORYBOOK_MODULE_TEST__,V={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:i,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:s.jsx(c,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:s.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},a={args:{density:"dense"},decorators:[e=>s.jsx("div",{className:"pf-detail-split-story-narrow",children:s.jsx(e,{})})],play:async({canvasElement:e})=>{const n=m(e);await o(n.getByLabelText("Recipe draft")).toBeVisible(),await o(n.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await o(n.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    density: "dense"
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    density: "dense"
  },
  decorators: [Story => <div className="pf-detail-split-story-narrow">
        <Story />
      </div>],
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText("Recipe draft")).toBeVisible();
    await expect(canvas.getByText("Combine the ingredients.")).toBeVisible();
    // Portable stories have no layout engine. Browsers apply the dense container query.
    if (canvasElement.getBoundingClientRect().width > 0) {
      await expect(canvas.queryByRole("separator")).not.toBeInTheDocument();
    }
  }
}`,...a.parameters?.docs?.source}}};const k=["Standard","Dense","DenseInNarrowRegion"];export{r as Dense,a as DenseInNarrowRegion,t as Standard,k as __namedExportsOrder,V as default};
