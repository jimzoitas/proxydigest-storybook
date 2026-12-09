import{j as a}from"./iframe-B7ew1KqZ.js";import{r as g}from"./ai-output-B6qr_TOI.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-C_fWgLDQ.js";import{B as b}from"./button-DNAJtD7-.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-GzIw9i-2.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-CmfIaRi1.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CNn3uGGQ.js";import"./overlay-events-DDuv0ecU.js";import"./as-child-button-B7vEOBK8.js";import"./AlertDialogTrigger-CjLtUqlQ.js";import"./DialogTrigger-BMx28abR.js";import"./useIsoLayoutEffect-DJwqI4J5.js";import"./useRenderElement-D2uyA3TO.js";import"./useOpenInteractionType-CvcVO_jK.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CfWdj98v.js";import"./useOnMount-DaL8K-Z9.js";import"./useAnimationFrame-BEuQZfdZ.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DpYD4_ve.js";import"./index-CC7gbseE.js";import"./index-BzsjNb5y.js";import"./reason-parts-CIvHH7Kc.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Cn1KG03w.js";import"./with-selector-C3QkLdGR.js";import"./useValueAsRef-BQwSWYzE.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Cs2LH6li.js";import"./useOpenChangeComplete-KpC2y6E3.js";import"./useTransitionStatus-D0ou-Zz-.js";import"./useValueChanged-D1_4qTeX.js";import"./store-CSM1eWxG.js";import"./useButton-pCuP0jwg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-iw4CRLs5.js";import"./composite-DrRmP47D.js";import"./inertValue-D66w4CZ3.js";import"./usePopupHandleStore-BiU2DMko.js";import"./DialogRoot-BfjMFUsf.js";import"./x-DEYPxoLz.js";import"./createLucideIcon-Ba4d2DuS.js";import"./badge-CdJvUHFn.js";import"./index-B8k91cqS.js";import"./helpers-C0lW0BVU.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-BH-o3AoQ.js";import"./accordion-D2blIjRM.js";import"./accordion-D7HOxrV2.js";import"./slot-Dn8icuH5.js";import"./useRender-BahDfjZA.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-CcrGbEGQ.js";import"./useControlled-BLNAja8R.js";import"./CompositeList-CngaXiKR.js";import"./useCompositeListItem-DNFoTaKJ.js";import"./useCollapsiblePanel-CxAVD0Wr.js";import"./chevron-down-B_fNjLty.js";import"./skeleton-B6dvvcUi.js";import"./use-api-82c68Gtm.js";import"./store-Ps8H_oPH.js";import"./index-BQtWxsvZ.js";import"./enums-EAYcOgKn.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CI--J9KI.js";import"./scale-CnGOdW8I.js";import"./flask-conical-C04uwAuY.js";import"./square-pen-Onhtd1QJ.js";import"./index-WD6qd0jU.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-BTCiQJYU.js";import"./request-BvKC-Wfx.js";import"./trackPosthogEvent-FF2kJOQn.js";import"./package-x-C9eAr4X0.js";import"./arrow-up-right-CyL3qRoK.js";import"./chunk-WWGJGFF6-BTaFy7Eb.js";import"./Indicator-DLRbylsS.js";import"./Button-D7DQeYuA.js";import"./loader-circle-BWG3lhAo.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const or={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
}`,...t.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...t.parameters?.docs?.description}}};const nr=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{u as Anatomy,t as AnatomyPreview,l as Empty,c as Error,m as Loading,d as NoIdentifier,s as OpenMention,n as Playground,p as Processing,nr as __namedExportsOrder,or as default};
