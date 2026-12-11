import{j as t}from"./iframe-Bh2O1w89.js";import{r as w}from"./ai-output-hvdSkpt2.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-BlsxWgb8.js";import{B as b}from"./button-CT1qPFRp.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-BrcdP7fg.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-BUNNY3Xv.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Bk-GSg7L.js";import"./overlay-events-BSP1W_aF.js";import"./as-child-button-BjZwN2IX.js";import"./AlertDialogTrigger-Bwtap8GZ.js";import"./DialogTrigger-Ch5yMpwK.js";import"./useIsoLayoutEffect-Dnb_L8lt.js";import"./useRenderElement-Dnvfbt_9.js";import"./useOpenInteractionType-BHOq0OFA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CH00F4E0.js";import"./useOnMount-1PPtN531.js";import"./useAnimationFrame-DYP9xRPL.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BHlkIcrZ.js";import"./index-CFZp5eYp.js";import"./index-CsIYo0l3.js";import"./reason-parts-BD20FX2d.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DoDanc9w.js";import"./with-selector-CuPaWs_x.js";import"./useValueAsRef-DFM8tvXY.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-KU3ADvst.js";import"./useOpenChangeComplete-B4XpsXg-.js";import"./useTransitionStatus-DFxLnNGS.js";import"./useValueChanged-BjnZnRMI.js";import"./store-E_z9qDna.js";import"./useButton-BuKQ89sR.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CWj62lck.js";import"./composite-DrRmP47D.js";import"./inertValue-BPBOGTVX.js";import"./usePopupHandleStore-OYLz2fFO.js";import"./DialogRoot-CKMJiPsp.js";import"./x-C0dRjY6i.js";import"./createLucideIcon-CgQKyCtd.js";import"./badge-Bh6r4qQK.js";import"./index-B8k91cqS.js";import"./helpers-BTS9qKyU.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-C5-Mih3P.js";import"./accordion-KR_76vDn.js";import"./accordion-Ba7PPZ-0.js";import"./slot-lwedfUwP.js";import"./useRender-fg4K0sho.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-CDW41RnT.js";import"./useControlled-CW5y6WsV.js";import"./CompositeList-FzQLvtxh.js";import"./useCompositeListItem-BnyAPrrL.js";import"./useCollapsiblePanel-Divmx7BU.js";import"./chevron-down-BW1UqFwo.js";import"./skeleton-Bm4h3hEX.js";import"./use-api-CG6JDnfi.js";import"./store-J8rHBi-C.js";import"./index-BQtWxsvZ.js";import"./enums-CvRaLNwO.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-5WPpLwDi.js";import"./scale-kpy0g5uu.js";import"./flask-conical-XQ-RuoNt.js";import"./square-pen-C2KaGTW2.js";import"./index-Bcw60I16.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-BvETY6SG.js";import"./request-k_CBgdVl.js";import"./trackPosthogEvent-BBRJxZ5Z.js";import"./package-x-BQ3NOcTx.js";import"./arrow-up-right-kj6WYxp3.js";import"./chunk-WWGJGFF6-4f2LG2aW.js";import"./badge-DGQ4EXX0.js";import"./cn-M6QGW1UD.js";import"./Indicator-C5Gu7pK6.js";import"./Button-Dhdi1ZYP.js";import"./loader-circle-Qoqb8Kgv.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const pr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
}`,...n.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...n.parameters?.docs?.description}}};const mr=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{g as Anatomy,n as AnatomyPreview,d as Empty,l as Error,c as Loading,u as NoIdentifier,p as OpenMention,s as Playground,m as Processing,mr as __namedExportsOrder,pr as default};
