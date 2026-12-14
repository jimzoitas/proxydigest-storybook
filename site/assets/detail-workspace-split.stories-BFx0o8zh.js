import{j as s}from"./iframe-LJEozY43.js";import{D as i}from"./detail-workspace-split-BU95pZLI.js";import{T as p}from"./text-CFIrYmo_.js";import{I as c}from"./input-CyT6e-JR.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-HCg4Ok_c.js";import"./react-resizable-panels.browser-DbqtyY_f.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-qlNGARcF.js";import"./createLucideIcon-YTYhaGKu.js";import"./useRender-Df0Jv_VL.js";import"./useRenderElement-Co2KwXVL.js";/* empty css                    */import"./Input-KDcHAb-Z.js";import"./useIsoLayoutEffect-E7CHOYlp.js";import"./useTimeout-BOe9QgIO.js";import"./useOnMount-CY5gKTBz.js";import"./useSetFieldFocused-DSeYtrHq.js";import"./useBaseUiId-qNGQFyYy.js";import"./reason-parts-Dk1OIPUT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-lZxdCE1y.js";const{expect:o,within:m}=__STORYBOOK_MODULE_TEST__,V={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:i,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:s.jsx(c,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:s.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},a={args:{density:"dense"},decorators:[e=>s.jsx("div",{className:"pf-detail-split-story-narrow",children:s.jsx(e,{})})],play:async({canvasElement:e})=>{const n=m(e);await o(n.getByLabelText("Recipe draft")).toBeVisible(),await o(n.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await o(n.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
