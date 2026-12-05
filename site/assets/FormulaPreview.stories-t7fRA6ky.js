import{j as a}from"./iframe-DcPVRLWG.js";import{r as g}from"./ai-output-Ch6qnl_x.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-gDguFBlG.js";import{B as b}from"./button-DqdCBH9J.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-l9WMLgdm.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-vM8P8f8V.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BoHTc4Oi.js";import"./overlay-events-BVDdIlKk.js";import"./as-child-button-BUPgRLAe.js";import"./AlertDialogTrigger-D_T5HYwP.js";import"./DialogTrigger-C_HmVb7u.js";import"./useIsoLayoutEffect-DFR3iL9d.js";import"./useRenderElement-Baj7A0pb.js";import"./useOpenInteractionType-Cyp8fYRy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DXgMq4XY.js";import"./useOnMount-DML1pOTm.js";import"./useAnimationFrame-Cun99bIU.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CYMdD0fB.js";import"./index-oRPpOSet.js";import"./index-CxcTo7k2.js";import"./reason-parts-CeM8lilA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CggajhVj.js";import"./with-selector-jyuf6-Fm.js";import"./useValueAsRef-BciXDpMY.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BXbvlzAR.js";import"./useOpenChangeComplete-pGQVvX9R.js";import"./useTransitionStatus-C5Q1yv0C.js";import"./useValueChanged-BSpjO7-X.js";import"./store-BiUkNWLf.js";import"./useButton-DsWEQIJG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DCqOlR3G.js";import"./composite-DrRmP47D.js";import"./inertValue-CXH197JU.js";import"./usePopupHandleStore-X3Ghh_EK.js";import"./DialogRoot-DsQXz7WI.js";import"./x-CTNNoA2C.js";import"./createLucideIcon-KKRSwvXJ.js";import"./badge-9iW6fw8X.js";import"./index-B8k91cqS.js";import"./helpers-BFxHedQ_.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-jubcTiBO.js";import"./accordion-BMpquGMj.js";import"./accordion-Cs3NlR7l.js";import"./slot-Do7JIufJ.js";import"./useRender-BFlx-M0E.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-CWcoT5_Q.js";import"./useControlled-Bpg8liT9.js";import"./CompositeList-CJXbArah.js";import"./useCompositeListItem-DWumQC0f.js";import"./useCollapsiblePanel-Cv2J5dvX.js";import"./chevron-down-BeurUKt5.js";import"./skeleton-DIv_1xi5.js";import"./use-api-BIE_cTSV.js";import"./store-CttET2Lw.js";import"./index-BQtWxsvZ.js";import"./enums-9UBz67fk.js";import"./schemas-CZ5Z7o0w.js";import"./scale-tjhacgM7.js";import"./flask-conical-C1foz_IP.js";import"./square-pen-DgAHRCOD.js";import"./index-DzwMD8L5.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-BJFQNW0-.js";import"./request-CIrFxYYu.js";import"./trackPosthogEvent-DT_dYlOw.js";import"./package-x-CjKlDe0h.js";import"./arrow-up-right-BRCkrT2g.js";import"./chunk-WWGJGFF6-s2RJApbZ.js";import"./Indicator-3pBzqCow.js";import"./Button-CNtyPkBJ.js";import"./loader-circle-k1fhymLJ.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const tr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
