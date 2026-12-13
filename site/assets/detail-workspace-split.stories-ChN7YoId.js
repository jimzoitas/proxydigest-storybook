import{j as s}from"./iframe-DSBlVsdd.js";import{D as i}from"./detail-workspace-split-Czc5bjI0.js";import{T as p}from"./text-CuV0N1CP.js";import{I as c}from"./input--OamBYOM.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-BumSeI4d.js";import"./react-resizable-panels.browser-BUOsI66a.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-Bzza4Jyt.js";import"./createLucideIcon-3LlaHaDx.js";import"./useRender-C8VoL5ca.js";import"./useRenderElement-DaemTGC-.js";/* empty css                    */import"./Input-pNaYToeG.js";import"./useIsoLayoutEffect-N2O5Q6ma.js";import"./useTimeout-EDNHkg4E.js";import"./useOnMount-DjVxe8j-.js";import"./useSetFieldFocused-j6pDf1xK.js";import"./useBaseUiId-BKOXeksE.js";import"./reason-parts-PRaFrkBu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C1bOaABk.js";const{expect:o,within:m}=__STORYBOOK_MODULE_TEST__,V={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:i,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:s.jsx(c,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:s.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},a={args:{density:"dense"},decorators:[e=>s.jsx("div",{className:"pf-detail-split-story-narrow",children:s.jsx(e,{})})],play:async({canvasElement:e})=>{const n=m(e);await o(n.getByLabelText("Recipe draft")).toBeVisible(),await o(n.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await o(n.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
