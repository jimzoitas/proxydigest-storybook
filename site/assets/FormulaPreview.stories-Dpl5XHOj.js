import{j as a}from"./iframe-D52HIzNA.js";import{r as g}from"./ai-output-B2IuVMrv.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-DMm0_LfR.js";import{B as b}from"./button-4vvihD4_.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-Du5-ScKh.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-BZl1szI9.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-tiTCTpDC.js";import"./overlay-events-BlWWV7jY.js";import"./as-child-button-CsrearLv.js";import"./AlertDialogTrigger-DMbf7stx.js";import"./DialogTrigger-CCP-XyGu.js";import"./useIsoLayoutEffect-A2kRieax.js";import"./useRenderElement-3P22fAui.js";import"./useOpenInteractionType-mAH4Dv7C.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BpXq7kct.js";import"./useOnMount-rNbKPzy4.js";import"./useAnimationFrame-CZqsNbwH.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CGFEybf3.js";import"./index-UBGslRZB.js";import"./index-C4sQyWl-.js";import"./reason-parts-BNGTHD7g.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BC_cRVGU.js";import"./with-selector-C7sZOiS8.js";import"./useValueAsRef-DF-bMjg5.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-C6OqcoIE.js";import"./useOpenChangeComplete-k0Aat7aG.js";import"./useTransitionStatus-DcFHpfdx.js";import"./useValueChanged-BdHyllZK.js";import"./store-DPSiH-yg.js";import"./useButton-SXOSi1lZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BK4dNp5-.js";import"./composite-DrRmP47D.js";import"./inertValue-B5_nbqQ5.js";import"./usePopupHandleStore-lKBAt78W.js";import"./DialogRoot-DWFq8ZKT.js";import"./x-Y2ithLdF.js";import"./createLucideIcon-5wMADCNS.js";import"./badge-DBxMpTeV.js";import"./index-B8k91cqS.js";import"./helpers-BuPOIdFZ.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-DUZATo2i.js";import"./accordion-qAULl6AG.js";import"./accordion-Dw1FDGVy.js";import"./slot-C5X5g4bu.js";import"./useRender-BznO1try.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-C4NfPDyQ.js";import"./useControlled-DspEBZEO.js";import"./CompositeList-CgOzfJkF.js";import"./useCompositeListItem-DeeRpk8L.js";import"./useCollapsiblePanel-Dh7zeXz3.js";import"./chevron-down-DmGc2whG.js";import"./skeleton-BO6bPWz2.js";import"./use-api-Svg_5QBt.js";import"./store-u_QbX3n9.js";import"./index-BQtWxsvZ.js";import"./enums-DXBXS1i5.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CcOWYvL7.js";import"./scale-DMvYCKqo.js";import"./flask-conical-5yGjgrP3.js";import"./square-pen-DX1S5RY3.js";import"./index-BMhGMCg9.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-DxwtMQO4.js";import"./request-ZnBX9MbB.js";import"./trackPosthogEvent-BzXo610e.js";import"./package-x-DNllQqvt.js";import"./arrow-up-right-Ea5q_JeY.js";import"./chunk-WWGJGFF6-CXsNSyfx.js";import"./Indicator-C8MW6z1q.js";import"./Button-RFZ5MTK8.js";import"./loader-circle-D7fMcG78.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const nr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

### API and states
formulaId is a string or null; null gives details-unavailable content without a request. formulaName names the dialog and mention. Dialog children must accept the shared DialogTrigger asChild props. Ready, pending, empty and error examples use actual responses; the processing example contains a mixing step. Open recipe links to the source's existing \`/formulas/{id}\` route in a new tab. No recipe is saved or applied.

### Accessibility and host obligations
The inline button is named by the recipe, the modal is titled and scroll capped, and the shared Base UI dialog adapter owns Escape/focus return. Keep ingredients and processing details read-only. Yield/cost values are explicit finite sample responses, not client-calculated authoritative results. Keyboard and click dismissal are exercised; server calculations and browser downloading remain integration responsibilities.`}}}},n={},s={play:async({canvasElement:e})=>{await y.click(i(e).getByRole("button",{name:"@Oat cocoa drink"}));const r=i(await i(document.body).findByRole("dialog"));await o(await r.findByText("Oat flour")).toBeVisible(),await o(await r.findByText("Mix beverage")).toBeVisible(),await y.keyboard("{Escape}"),await o(i(document.body).queryByRole("dialog")).not.toBeInTheDocument()}},p={args:{surface:"preview"},play:async({canvasElement:e})=>{await o(await i(e).findByText("Mix beverage")).toBeVisible()}},m={args:{surface:"preview"},parameters:{msw:{handlers:g("loading")}}},c={args:{surface:"preview"},parameters:{msw:{handlers:g("error")}},play:async({canvasElement:e})=>{await o(await i(e).findByText("Local recipe preview unavailable")).toBeVisible()}},l={args:{surface:"preview"},parameters:{msw:{handlers:g("empty")}}},d={args:{surface:"preview",formulaId:""}},u={args:{surface:"dialog"},parameters:{docs:{description:{story:"Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."}}}},t={args:{surface:"preview"}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "@Oat cocoa drink"
    }));
    const dialog = within(await within(document.body).findByRole("dialog"));
    await expect(await dialog.findByText("Oat flour")).toBeVisible();
    await expect(await dialog.findByText("Mix beverage")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect(within(document.body).queryByRole("dialog")).not.toBeInTheDocument();
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Mix beverage")).toBeVisible();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("loading")
    }
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("error")
    }
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Local recipe preview unavailable")).toBeVisible();
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("empty")
    }
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview",
    formulaId: ""
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "dialog"
  },
  parameters: {
    docs: {
      description: {
        story: "Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."
      }
    }
  }
}`,...u.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  }
}`,...t.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...t.parameters?.docs?.description}}};const sr=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{u as Anatomy,t as AnatomyPreview,l as Empty,c as Error,m as Loading,d as NoIdentifier,s as OpenMention,n as Playground,p as Processing,sr as __namedExportsOrder,nr as default};
