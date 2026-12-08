import{j as a}from"./iframe-BOEnA8gr.js";import{r as g}from"./ai-output-68XU6H8U.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-B0V8ykf0.js";import{B as b}from"./button-CFeJ3c8u.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-DVlhL3WJ.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-DqDlwbut.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DNDgnACV.js";import"./overlay-events-8sfj5F6A.js";import"./as-child-button-DUyBrpn_.js";import"./AlertDialogTrigger-wfLd5ehL.js";import"./DialogTrigger-D69m7EZS.js";import"./useIsoLayoutEffect-D73OTnL2.js";import"./useRenderElement-h5BbapaA.js";import"./useOpenInteractionType-hXqyQp1l.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CnkQ_kE5.js";import"./useOnMount-BAzAr9FD.js";import"./useAnimationFrame-BdnlagbB.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DfZQdiRv.js";import"./index-DYEBjiZI.js";import"./index-i-IDP5Na.js";import"./reason-parts-DZtQRUWM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CNLsn1mY.js";import"./with-selector-CWrHTtvp.js";import"./useValueAsRef-DRlxwPWy.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BKFnX7Y7.js";import"./useOpenChangeComplete-BjDIEvIK.js";import"./useTransitionStatus-DLmpZHM4.js";import"./useValueChanged-C9zMJjVu.js";import"./store-DKGUahIN.js";import"./useButton-DZ9vHv8Z.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DnvgBz_F.js";import"./composite-DrRmP47D.js";import"./inertValue-DYuFePXx.js";import"./usePopupHandleStore-DOF_4U4k.js";import"./DialogRoot-Dy0dcMHm.js";import"./x-BpE6lfdF.js";import"./createLucideIcon-DMGx33rr.js";import"./badge-DjU1vMhH.js";import"./index-B8k91cqS.js";import"./helpers-1tBga81r.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-LFNquzw6.js";import"./accordion-B57rSmTK.js";import"./accordion-BESm2B3D.js";import"./slot-BS3ZGA8M.js";import"./useRender-DJHiO6IK.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-B_oKfACF.js";import"./useControlled-0yufnSq-.js";import"./CompositeList-BEEwGSE_.js";import"./useCompositeListItem-ePRC34sN.js";import"./useCollapsiblePanel-DTG8z4_R.js";import"./chevron-down-Cgew-SUt.js";import"./skeleton-BPva2kzm.js";import"./use-api-BZ0Sc_cA.js";import"./store-CciDHD-F.js";import"./index-BQtWxsvZ.js";import"./enums-BwtnLcFw.js";import"./schemas-C5jySIcZ.js";import"./scale-Beq_x4gI.js";import"./flask-conical-B8B_WVfP.js";import"./square-pen-Bpw2213w.js";import"./index-DyGvQKTP.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-CcSshNkD.js";import"./request-DcfPcSFA.js";import"./trackPosthogEvent-zI7gNDD6.js";import"./package-x-DUfD6MSR.js";import"./arrow-up-right-R0qdD1rS.js";import"./chunk-WWGJGFF6-BnaffsDd.js";import"./Indicator-05eWfMhY.js";import"./Button-Jk_NCISu.js";import"./loader-circle-i4Tdq9sB.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const tr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
