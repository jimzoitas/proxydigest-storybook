import{j as s}from"./iframe-Cld12ChX.js";import{D as i}from"./detail-workspace-split-5owEjZ7z.js";import{T as p}from"./text-VW9CaUNC.js";import{I as c}from"./input-DXFcQ33H.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-DuPwEav_.js";import"./react-resizable-panels.browser-CrxajHVH.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-Bkdompfe.js";import"./createLucideIcon-ChrHQaGe.js";import"./useRender-C1ARz6q1.js";import"./useRenderElement-CA0pG72-.js";/* empty css                    */import"./Input-CvXmFGf3.js";import"./useIsoLayoutEffect-eNE6ThSY.js";import"./useTimeout-Bh7zSkQk.js";import"./useOnMount-C008nIH9.js";import"./useSetFieldFocused-izFj-wcS.js";import"./useBaseUiId-DduRU168.js";import"./reason-parts-0aWmHeVY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C8B-Glfo.js";const{expect:o,within:m}=__STORYBOOK_MODULE_TEST__,V={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:i,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:s.jsx(c,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:s.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},a={args:{density:"dense"},decorators:[e=>s.jsx("div",{className:"pf-detail-split-story-narrow",children:s.jsx(e,{})})],play:async({canvasElement:e})=>{const n=m(e);await o(n.getByLabelText("Recipe draft")).toBeVisible(),await o(n.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await o(n.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
