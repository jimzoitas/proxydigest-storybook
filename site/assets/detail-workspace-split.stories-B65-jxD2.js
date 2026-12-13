import{j as s}from"./iframe-BQpxr49o.js";import{D as i}from"./detail-workspace-split-B9R69IVp.js";import{T as p}from"./text-CGbNjyDb.js";import{I as c}from"./input-WQERsveI.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-F_CAe01D.js";import"./react-resizable-panels.browser-XXXDL5e5.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-BOKNH6SW.js";import"./createLucideIcon-D7Q7P5ft.js";import"./useRender-DaK0umcY.js";import"./useRenderElement-CR1FRuun.js";/* empty css                    */import"./Input-DVPP17ON.js";import"./useIsoLayoutEffect-DbnHXNhx.js";import"./useTimeout-DOKH_fmL.js";import"./useOnMount-BEHiY3pJ.js";import"./useSetFieldFocused-RfECY3Pq.js";import"./useBaseUiId-DtZt8nCm.js";import"./reason-parts-Cuv2eeAY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BkoXI2aI.js";const{expect:o,within:m}=__STORYBOOK_MODULE_TEST__,V={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:i,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:s.jsx(c,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:s.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},a={args:{density:"dense"},decorators:[e=>s.jsx("div",{className:"pf-detail-split-story-narrow",children:s.jsx(e,{})})],play:async({canvasElement:e})=>{const n=m(e);await o(n.getByLabelText("Recipe draft")).toBeVisible(),await o(n.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await o(n.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
