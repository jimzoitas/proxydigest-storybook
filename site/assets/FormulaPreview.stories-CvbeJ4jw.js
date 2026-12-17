import{j as t}from"./iframe-Blf-cEp-.js";import{r as w}from"./ai-output-BMwmxenQ.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-cAjKMstQ.js";import{B as b}from"./button-C-6Rp4IT.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-D5FMrj_u.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-MOYcf-wS.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Cs39Hj-s.js";import"./overlay-events-CcP95SN8.js";import"./as-child-button-CfNiv5I8.js";import"./AlertDialogTrigger-iqEg-Sqd.js";import"./DialogTrigger-B5GMTNQn.js";import"./useIsoLayoutEffect-CwJrE09h.js";import"./useRenderElement-CQd3PZbv.js";import"./useOpenInteractionType-NQ3p7KY2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-Cwm6XW9G.js";import"./useOnMount-C5xyuiY5.js";import"./useAnimationFrame-q9AP3YRu.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-XSHAMq9d.js";import"./index-JBymQhh4.js";import"./index-DqamgHyc.js";import"./reason-parts-CR61N-gO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BOHIkS-p.js";import"./with-selector-bf6RWJFN.js";import"./useValueAsRef-DJk93XNf.js";import"./FloatingRootStore-DRphEEWf.js";import"./useOpenChangeComplete-BGYdVCkW.js";import"./useTransitionStatus-AkBvtA2m.js";import"./useValueChanged-C1qhQNW9.js";import"./store-ugduJlKs.js";import"./useButton-CCJSIU5B.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BaWnTrzW.js";import"./composite-DrRmP47D.js";import"./inertValue-Su958yIv.js";import"./usePopupHandleStore-yJLk-NZ7.js";import"./DialogRoot-oB9Rjn4y.js";import"./x-BYEDN4yQ.js";import"./createLucideIcon-5dgP6OuR.js";import"./badge-JsOrU-vC.js";import"./index-B8k91cqS.js";import"./helpers-vlQi9XmD.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-CjoAHMlG.js";import"./accordion-qL-jqgss.js";import"./accordion-BRiaNoYp.js";import"./slot-CfSgMZzs.js";import"./useRender-CE8ZORXh.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-B62s3AOo.js";import"./useControlled-gU60HVvW.js";import"./CompositeList-qLvBxTxf.js";import"./useCompositeListItem-ClDIF2rf.js";import"./useCollapsiblePanel-BBVqvc9j.js";import"./chevron-down-Bl60HOGg.js";import"./skeleton-Bqj8oFM8.js";import"./use-api-DtwNJsR9.js";import"./store-CuLRwroC.js";import"./index-BQtWxsvZ.js";import"./enums-C7jn4jgh.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Dr2D221M.js";import"./scale-dVoRBz5n.js";import"./flask-conical-BNjuefEC.js";import"./square-pen-DP930ahX.js";import"./index-Bbg_dGkF.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-CLVz5z8x.js";import"./request-BgPVu6Y5.js";import"./trackPosthogEvent-Un_Pdm2B.js";import"./package-x-HaOLe8Fu.js";import"./arrow-up-right-CCy5t4TP.js";import"./chunk-WWGJGFF6-DO89l_c1.js";import"./badge-DKA1T24G.js";import"./cn-M6QGW1UD.js";import"./Indicator-NCe8WeTw.js";import"./Button-DXZzjlQI.js";import"./loader-circle-Ci7V4FIY.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const sr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
