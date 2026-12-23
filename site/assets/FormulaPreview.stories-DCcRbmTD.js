import{j as t}from"./iframe-jAnSH5Tf.js";import{r as w}from"./ai-output-CtKsmV4p.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-DjtUfx1-.js";import{B as b}from"./button-BbXyWn5t.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-B8t19Dr7.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-Bc3q4EkC.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-kHWJEQS9.js";import"./overlay-events-ssp0k-1J.js";import"./as-child-button-DdlOHdew.js";import"./AlertDialogTrigger-BHGksX6N.js";import"./DialogTrigger-BoKz-Xza.js";import"./useIsoLayoutEffect-BVITKmmJ.js";import"./useRenderElement-C_ZqbgEi.js";import"./useOpenInteractionType-DmKt18za.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DVg2hEoH.js";import"./useOnMount-CaB9gnqT.js";import"./useAnimationFrame-Bh7rBz5_.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DustbCZU.js";import"./index-DFHsCDem.js";import"./index-pMdUYN2d.js";import"./reason-parts-CvzF1FHO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BzxFM3co.js";import"./with-selector--a_eMcZJ.js";import"./useValueAsRef-CcYcPtl7.js";import"./FloatingRootStore-DSW6EyrE.js";import"./useOpenChangeComplete-Cm9eEDbO.js";import"./useTransitionStatus-DT9pWVUa.js";import"./useValueChanged-BYPq1spK.js";import"./store-BVcPV4cH.js";import"./useButton-Dtjz8CUJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DYYp32w2.js";import"./composite-DrRmP47D.js";import"./inertValue-GhasL7wX.js";import"./usePopupHandleStore-BBsnSqf6.js";import"./DialogRoot-YYU5NKe_.js";import"./x-BhdnvFCB.js";import"./createLucideIcon-CJq1-JxC.js";import"./badge-BpIDFZVK.js";import"./index-B8k91cqS.js";import"./helpers-BJoq1X_n.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-7tp07toR.js";import"./accordion-RN6rr9T9.js";import"./accordion-BUyRjQDM.js";import"./slot-pWiYWIpm.js";import"./useRender-CqsDVz2V.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-C6DbgWbD.js";import"./useControlled-BCJz8S52.js";import"./CompositeList-9_kypjgP.js";import"./useCompositeListItem-Cm9nMv8A.js";import"./useCollapsiblePanel-SgYvwIjk.js";import"./chevron-down-DT0_D9OO.js";import"./skeleton-boWc7F_3.js";import"./use-api-DBIOIg0S.js";import"./store-rT1JiBCC.js";import"./index-BQtWxsvZ.js";import"./enums-BD8Tyv4R.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-WrnDr5hD.js";import"./scale-zRxdTSsm.js";import"./flask-conical-BI-8WA66.js";import"./square-pen-RE8dfEOo.js";import"./index-CkdHeULT.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-B_zEgADl.js";import"./request-CoGFMMLJ.js";import"./trackPosthogEvent-DyzxPd1f.js";import"./package-x-C1ULpKCB.js";import"./arrow-up-right-CpLmLN7J.js";import"./chunk-WWGJGFF6-CX-4-r4O.js";import"./badge-MPoApsxa.js";import"./cn-M6QGW1UD.js";import"./Indicator-B2-1odFf.js";import"./Button-KLXCKG0O.js";import"./loader-circle-6XmhMPw4.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const sr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

### API and states
formulaId is a string or null; null gives details-unavailable content without a request. formulaName names the dialog and mention. Dialog children must accept the shared DialogTrigger asChild props. Ready, pending, empty and error examples use actual responses; the processing example contains a mixing step. Open recipe links to the source's existing \`/formulas/{id}\` route in a new tab. No recipe is saved or applied.

### Accessibility and host obligations
The inline button is named by the recipe, the modal is titled and scroll capped, and the shared Base UI dialog adapter owns Escape/focus return. Keep ingredients and processing details read-only. Yield/cost values are explicit finite sample responses, not client-calculated authoritative results. Keyboard and click dismissal are exercised; server calculations and browser downloading remain integration responsibilities.`}}}},s={},p={play:async({canvasElement:e})=>{const r=i(e).getByRole("button",{name:"@Oat cocoa drink"});await a(r).toHaveAttribute("data-variant","secondary"),r.focus(),await y.keyboard("{Enter}");const o=i(await i(document.body).findByRole("dialog"));await a(await o.findByText("Oat flour")).toBeVisible(),await a(await o.findByText("Mix beverage")).toBeVisible(),await y.keyboard("{Escape}"),await a(i(document.body).queryByRole("dialog")).not.toBeInTheDocument(),await a(r).toHaveFocus()}},m={args:{surface:"preview"},play:async({canvasElement:e})=>{await a(await i(e).findByText("Mix beverage")).toBeVisible()}},c={args:{surface:"preview"},parameters:{msw:{handlers:w("loading")}}},l={args:{surface:"preview"},parameters:{msw:{handlers:w("error")}},play:async({canvasElement:e})=>{await a(await i(e).findByText("Local recipe preview unavailable")).toBeVisible()}},d={args:{surface:"preview"},parameters:{msw:{handlers:w("empty")}}},u={args:{surface:"preview",formulaId:""}},g={args:{surface:"dialog"},parameters:{docs:{description:{story:"Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."}}}},n={args:{surface:"preview"}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const mention = within(canvasElement).getByRole("button", {
      name: "@Oat cocoa drink"
    });
    await expect(mention).toHaveAttribute("data-variant", "secondary");
    mention.focus();
    await userEvent.keyboard("{Enter}");
    const dialog = within(await within(document.body).findByRole("dialog"));
    await expect(await dialog.findByText("Oat flour")).toBeVisible();
    await expect(await dialog.findByText("Mix beverage")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect(within(document.body).queryByRole("dialog")).not.toBeInTheDocument();
    await expect(mention).toHaveFocus();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Mix beverage")).toBeVisible();
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("loading")
    }
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("empty")
    }
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview",
    formulaId: ""
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  }
}`,...n.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...n.parameters?.docs?.description}}};const pr=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{g as Anatomy,n as AnatomyPreview,d as Empty,l as Error,c as Loading,u as NoIdentifier,p as OpenMention,s as Playground,m as Processing,pr as __namedExportsOrder,sr as default};
