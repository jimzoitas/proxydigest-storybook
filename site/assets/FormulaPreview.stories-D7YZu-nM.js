import{j as a}from"./iframe-CC4xfohG.js";import{r as g}from"./ai-output-ClqkwiBV.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-DkUuRqeh.js";import{B as b}from"./button-BC_jZxHf.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-Dxot3Pr6.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-CxyA_FzE.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DpPijF8Q.js";import"./overlay-events-BHyEzgiZ.js";import"./as-child-button-CRSb1gvM.js";import"./AlertDialogTrigger-uHr3Bx2J.js";import"./DialogTrigger-BJCuKqxh.js";import"./useIsoLayoutEffect-9ajZI-5L.js";import"./useRenderElement-BTdmyhq1.js";import"./useOpenInteractionType-D16Djopo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DlfsRdaP.js";import"./useOnMount-B9tgddWb.js";import"./useAnimationFrame-CjjaNLBO.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DVqt8icx.js";import"./index-C4lG6a2W.js";import"./index-uttTCJnH.js";import"./reason-parts-Bi7F3qgA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-B9VHqPon.js";import"./with-selector-DyxRs6m3.js";import"./useValueAsRef-BSn1UjNr.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CZAmufsi.js";import"./useOpenChangeComplete-BYymFVSQ.js";import"./useTransitionStatus-DttD-Ajk.js";import"./useValueChanged-B8t_zLF8.js";import"./store-DsP28VA9.js";import"./useButton-Dw8X9zKd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DAqsHjBI.js";import"./composite-DrRmP47D.js";import"./inertValue-Dt1uCQPP.js";import"./usePopupHandleStore-BdoqzKKB.js";import"./DialogRoot-GQJ87p4t.js";import"./x-DeK8S5zS.js";import"./createLucideIcon-CUqdYjQb.js";import"./badge-Cl5jIjqN.js";import"./index-B8k91cqS.js";import"./helpers-Db3WKfiE.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-fcQqTp9y.js";import"./accordion-CZ_zo-0u.js";import"./accordion-CfWl7PSE.js";import"./slot-DXOaRdON.js";import"./useRender-1KxjkAnE.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-UPxWURkh.js";import"./useControlled-DkIWbK74.js";import"./CompositeList-lwOQ78FF.js";import"./useCompositeListItem-D14S03ES.js";import"./useCollapsiblePanel-C0BLkwPw.js";import"./chevron-down-sWeZ9LZl.js";import"./skeleton-Dz43OQ5B.js";import"./use-api-CXZwLLjW.js";import"./store-oClJ6eQW.js";import"./index-BQtWxsvZ.js";import"./enums-CgCucBkz.js";import"./schemas-C5jySIcZ.js";import"./scale-ERVD2vCZ.js";import"./flask-conical-CnjAWTLU.js";import"./square-pen-qpw8blg_.js";import"./index-CJGI9wRA.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-D7CPehMG.js";import"./request-DFZMISzE.js";import"./trackPosthogEvent-CV-0f4tO.js";import"./package-x-BvwLWang.js";import"./arrow-up-right-DmqGPJ9R.js";import"./chunk-WWGJGFF6-rFzqUccO.js";import"./Indicator-DSb2X4Bo.js";import"./Button-CMmkNoZh.js";import"./loader-circle-CcnsheQS.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const tr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
}`,...t.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...t.parameters?.docs?.description}}};const or=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{u as Anatomy,t as AnatomyPreview,l as Empty,c as Error,m as Loading,d as NoIdentifier,s as OpenMention,n as Playground,p as Processing,or as __namedExportsOrder,tr as default};
