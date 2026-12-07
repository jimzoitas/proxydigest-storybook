import{j as a}from"./iframe-BGrT9lZR.js";import{r as g}from"./ai-output-hhzzxZCk.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-CAiiBF8E.js";import{B as b}from"./button-CG82sPN0.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-CLct4i-I.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-CB25lBh8.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Cxcj89Gk.js";import"./overlay-events-DjWGY3pA.js";import"./as-child-button-BWrymgNx.js";import"./AlertDialogTrigger-erIDn3KQ.js";import"./DialogTrigger-DUxp0bkw.js";import"./useIsoLayoutEffect-B7VBsaQ3.js";import"./useRenderElement-J7-_XUsp.js";import"./useOpenInteractionType-BE0a9R4I.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DDFQX-qs.js";import"./useOnMount-QUNqGTWE.js";import"./useAnimationFrame-2b7T2o62.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-NyIDmNVt.js";import"./index-vtdEDIrG.js";import"./index-BOgj4Lza.js";import"./reason-parts--5wxbEi9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BEgy7gra.js";import"./with-selector-B2m1xC0y.js";import"./useValueAsRef-5bIF4fX6.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-C5CB3yAJ.js";import"./useOpenChangeComplete-A6kGu3QE.js";import"./useTransitionStatus-BJQ2RAW1.js";import"./useValueChanged-28SNCFE8.js";import"./store-CR3X1eyC.js";import"./useButton-92_jVjmt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BqLpP1rk.js";import"./composite-DrRmP47D.js";import"./inertValue-6Z9n_Hc3.js";import"./usePopupHandleStore-ouFs6UU4.js";import"./DialogRoot-Y5JzgKpe.js";import"./x-Bc-ajI6q.js";import"./createLucideIcon-y1ESCmxp.js";import"./badge-DsSqHq2r.js";import"./index-B8k91cqS.js";import"./helpers-NcsbcYpr.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-CopEiDU8.js";import"./accordion-BjPb8WVz.js";import"./accordion-_3VKBY9Q.js";import"./slot-BaXxA86x.js";import"./useRender-CQ3RQ_P6.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-BDXhYacZ.js";import"./useControlled-DxDfq-Ae.js";import"./CompositeList-DsvOtqJc.js";import"./useCompositeListItem-ClTvHp87.js";import"./useCollapsiblePanel-B5zQDGBf.js";import"./chevron-down-B8SLwrAS.js";import"./skeleton-B-jsgoLB.js";import"./use-api-CcKIAx_H.js";import"./store-OGWPohum.js";import"./index-BQtWxsvZ.js";import"./enums-CK4krkj6.js";import"./schemas-C5jySIcZ.js";import"./scale-BEtQdhUM.js";import"./flask-conical-GBXoCBL5.js";import"./square-pen-DdhLbV9S.js";import"./index-D0PuFYAE.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-DVn3LlWJ.js";import"./request-CpROxyFm.js";import"./trackPosthogEvent-BkNwRGx1.js";import"./package-x-Bhgtf_xL.js";import"./arrow-up-right-DtiLdIL4.js";import"./chunk-WWGJGFF6-bRPxBzVc.js";import"./Indicator-D57qsbgj.js";import"./Button-jU_UgGW-.js";import"./loader-circle-CXl8GWwt.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const tr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
