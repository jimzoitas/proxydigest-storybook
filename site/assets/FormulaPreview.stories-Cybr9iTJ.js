import{j as a}from"./iframe-B8jzEEzP.js";import{r as g}from"./ai-output-t_jLws1i.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-B2GxQCF3.js";import{B as b}from"./button-B3VuzcSk.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-DpUszvMx.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-DSIoTd3D.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BCfBB4ft.js";import"./overlay-events-Dvn6vDU7.js";import"./as-child-button-CoyLrjhz.js";import"./AlertDialogTrigger-Bz-4fWPD.js";import"./DialogTrigger-CSJEgRBn.js";import"./useIsoLayoutEffect-DP8rCvI3.js";import"./useRenderElement-QMcY6A5A.js";import"./useOpenInteractionType-DVTXAM-X.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-By9DTCiv.js";import"./useOnMount-DvFn4yYb.js";import"./useAnimationFrame-B8YxL7sD.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DLIC2IOd.js";import"./index-CejId_kJ.js";import"./index-CIWUis4P.js";import"./reason-parts-C9JTGsHr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BBcmYiMU.js";import"./with-selector-BUXQ-0EO.js";import"./useValueAsRef-DgNcL15k.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-C6vwVA4m.js";import"./useOpenChangeComplete-D2qjDoOM.js";import"./useTransitionStatus-DmmDBWVP.js";import"./useValueChanged-h-cXGPMK.js";import"./store-BSVduPqv.js";import"./useButton-CIQIUuJy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-vfe6kHmP.js";import"./composite-DrRmP47D.js";import"./inertValue-PvHm3CxS.js";import"./usePopupHandleStore-DMuh8Uu0.js";import"./DialogRoot-BrFBLt6w.js";import"./x-CchfEDtt.js";import"./createLucideIcon-Br48GKQ4.js";import"./badge-vlyTV-Wx.js";import"./index-B8k91cqS.js";import"./helpers-ATigjXGP.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-tvnikKBf.js";import"./accordion-DH1iGzHZ.js";import"./accordion-CIWKDW5e.js";import"./slot-CZWqqHyL.js";import"./useRender-Bo8AHMLe.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-BHjOBIbk.js";import"./useControlled-D01nmwDE.js";import"./CompositeList-CC5xgwMX.js";import"./useCompositeListItem-ApTPOavE.js";import"./useCollapsiblePanel-BTK5H0Pv.js";import"./chevron-down-BCpVicWm.js";import"./skeleton-CrSAUGkX.js";import"./use-api-DMM45FoE.js";import"./store-C2oTPfWO.js";import"./index-BQtWxsvZ.js";import"./enums-BJOspmwV.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DVQmDtUH.js";import"./scale-BI2UbTfY.js";import"./flask-conical-BFn_u58R.js";import"./square-pen-Ci1l0qRp.js";import"./index-EZbIGHBi.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-CmLxyboc.js";import"./request-pd54HtBi.js";import"./trackPosthogEvent-B3wGcsZm.js";import"./package-x-Dxgrh1B7.js";import"./arrow-up-right-CA_LQ8M9.js";import"./chunk-WWGJGFF6-BpV2oyLS.js";import"./Indicator-C0RUzos6.js";import"./Button-GZEhTCyI.js";import"./loader-circle-CgZY5l7m.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const nr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
