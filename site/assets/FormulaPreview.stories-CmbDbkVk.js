import{j as a}from"./iframe-BWEHvRMn.js";import{r as g}from"./ai-output-u_srtwXb.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-D5ez5fz2.js";import{B as b}from"./button-bBLqCpbq.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-DEMmd9Y1.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-DKLMoKoV.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-B7omzMAW.js";import"./overlay-events-BXVHk2XF.js";import"./as-child-button-DbJtFmfL.js";import"./AlertDialogTrigger-CiNqfUsR.js";import"./DialogTrigger-Cs3xkB99.js";import"./useIsoLayoutEffect-CJ396Y24.js";import"./useRenderElement-CH1figYU.js";import"./useOpenInteractionType-CFn0DzvD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BV-kTsk2.js";import"./useOnMount-BlNlAGPn.js";import"./useAnimationFrame-D5Dy8Bfw.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-jukd4yAi.js";import"./index-K6pownrw.js";import"./index-CGv1dWdK.js";import"./reason-parts-Bq4WW8h3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CeUJD32A.js";import"./with-selector-BYls5AuS.js";import"./useValueAsRef-D9QNQooP.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-hHzgE4dP.js";import"./useOpenChangeComplete-uiw7drtD.js";import"./useTransitionStatus-Bo4Ut-04.js";import"./useValueChanged-BOsXsbUw.js";import"./store-yj3R2quq.js";import"./useButton-CvQJ3rst.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-Bqnpak8l.js";import"./composite-DrRmP47D.js";import"./inertValue-he1UHufa.js";import"./usePopupHandleStore-CkAmfrP8.js";import"./DialogRoot-CH3fCTx8.js";import"./x-DDbKbVYC.js";import"./createLucideIcon-CsZ8LYFG.js";import"./badge-BzCmJRUB.js";import"./index-B8k91cqS.js";import"./helpers-DFDtRbRf.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-DgcFxiwA.js";import"./accordion-BVPXriya.js";import"./accordion-DJ2-Zy9_.js";import"./slot-Cwwm5NYS.js";import"./useRender-DNg5l4o5.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-9B5BHQFu.js";import"./useControlled-RxGKcGVO.js";import"./CompositeList-BrpPSc00.js";import"./useCompositeListItem-Clx2CpeE.js";import"./useCollapsiblePanel-CKN8GKYa.js";import"./chevron-down-Cwgx_jRD.js";import"./skeleton-B2wfdcbV.js";import"./use-api-Cc87lKJI.js";import"./store-DBKNKT-P.js";import"./index-BQtWxsvZ.js";import"./enums-B7GzjxT9.js";import"./schemas-C5jySIcZ.js";import"./scale-DSEx7fa2.js";import"./flask-conical-DSHlsedm.js";import"./square-pen-BHjinUdv.js";import"./index-pzXX4W9g.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-CGiFpAMq.js";import"./request-BfckO_2h.js";import"./trackPosthogEvent-i0ACbq9z.js";import"./package-x-BzowNFgb.js";import"./arrow-up-right-C7-04AL_.js";import"./chunk-WWGJGFF6-S_8S5426.js";import"./Indicator-YGKnwXpk.js";import"./Button-DaaguxkE.js";import"./loader-circle-CdIJvhjd.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const tr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
