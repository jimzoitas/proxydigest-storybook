import{j as s}from"./iframe-BaLKXTVZ.js";import{D as i}from"./detail-workspace-split-aJ8u-Tg6.js";import{T as p}from"./text-CHfDYyqs.js";import{I as c}from"./input-8Hzf6JDP.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-C5viiAVh.js";import"./react-resizable-panels.browser-B3GbNjpT.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-C8eCYSO9.js";import"./createLucideIcon-DNtxnA9F.js";import"./useRender-o7cvgOlP.js";import"./useRenderElement-DAEH321m.js";/* empty css                    */import"./Input-DlxCFueT.js";import"./useIsoLayoutEffect-C6mWaHgt.js";import"./useTimeout-Cl7n1FGb.js";import"./useOnMount-CcAT8FYF.js";import"./useSetFieldFocused-DDM0Stcp.js";import"./useBaseUiId-CDQFHEGJ.js";import"./reason-parts-C-b8wyME.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DBQCBTJI.js";const{expect:o,within:m}=__STORYBOOK_MODULE_TEST__,V={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:i,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:s.jsx(c,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:s.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},a={args:{density:"dense"},decorators:[e=>s.jsx("div",{className:"pf-detail-split-story-narrow",children:s.jsx(e,{})})],play:async({canvasElement:e})=>{const n=m(e);await o(n.getByLabelText("Recipe draft")).toBeVisible(),await o(n.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await o(n.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
