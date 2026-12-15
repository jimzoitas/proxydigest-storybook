import{j as s}from"./iframe-BIKLhLkC.js";import{D as i}from"./detail-workspace-split-Ctc0IuI8.js";import{T as p}from"./text-ByjChltx.js";import{I as c}from"./input-Djl6YyIv.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-TW6fEgIC.js";import"./react-resizable-panels.browser-Bkk78EMR.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-hMzY-oF9.js";import"./createLucideIcon-S--tn2u3.js";import"./useRender-CWfdabCu.js";import"./useRenderElement-C1kOFS18.js";/* empty css                    */import"./Input-CBhQz2XW.js";import"./useIsoLayoutEffect-BfyPM4y3.js";import"./useTimeout-CHLtYGZs.js";import"./useOnMount-BALEuz1S.js";import"./useSetFieldFocused-aucaXQw1.js";import"./useBaseUiId-Br3FVq_U.js";import"./reason-parts-BcPm8xmH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BQy7zv2O.js";const{expect:o,within:m}=__STORYBOOK_MODULE_TEST__,V={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:i,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:s.jsx(c,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:s.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},a={args:{density:"dense"},decorators:[e=>s.jsx("div",{className:"pf-detail-split-story-narrow",children:s.jsx(e,{})})],play:async({canvasElement:e})=>{const n=m(e);await o(n.getByLabelText("Recipe draft")).toBeVisible(),await o(n.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await o(n.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
