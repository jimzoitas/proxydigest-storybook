import{j as t}from"./iframe-b08CL0Tt.js";import{r as w}from"./ai-output-mOIWVJax.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-DsK0ZpYy.js";import{B as b}from"./button-BZKVQJeR.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-Dcj7Wp-0.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-iS8K7zkT.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-eWv83DQx.js";import"./overlay-events-COfmTlWz.js";import"./as-child-button-CJixzbsr.js";import"./AlertDialogTrigger-3RN8FETC.js";import"./DialogTrigger-C5834Kn8.js";import"./useIsoLayoutEffect-DnspmUN2.js";import"./useRenderElement-CubbNJPl.js";import"./useOpenInteractionType-CIDeTdCb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DyLDEu1r.js";import"./useOnMount-CK6-hL3C.js";import"./useAnimationFrame-DkFTi-vM.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CFC6iAqh.js";import"./index-xFlEEnvo.js";import"./index-DDkUOEBV.js";import"./reason-parts-CNIlUmXg.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-B5KWJkgy.js";import"./with-selector-DVAayoxm.js";import"./useValueAsRef-BmSOVqeu.js";import"./FloatingRootStore-DHpdOtOy.js";import"./useOpenChangeComplete-BUgiBNZC.js";import"./useTransitionStatus-GWom9fdl.js";import"./useValueChanged-vvbgxW4N.js";import"./store-BqKduGCp.js";import"./useButton-ZH7B4UaM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DFMyleJt.js";import"./composite-DrRmP47D.js";import"./inertValue-CUhGmloA.js";import"./usePopupHandleStore-PPoEdzwl.js";import"./DialogRoot-u8JKrXyC.js";import"./x-D2n_Da5l.js";import"./createLucideIcon-CRXxcETd.js";import"./badge-C1WLAY_B.js";import"./index-B8k91cqS.js";import"./helpers-BPbk0icK.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-BGefY6_3.js";import"./accordion-D-aOxaPF.js";import"./accordion-LrG50zH5.js";import"./slot-Dz47iB6Z.js";import"./useRender-Bba1x8Px.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-CDj_YgJy.js";import"./useControlled-CVlpjTCr.js";import"./CompositeList-BNJvgFLh.js";import"./useCompositeListItem-BgnIjL6f.js";import"./useCollapsiblePanel-ShKaZoMc.js";import"./chevron-down-DFyGhwSC.js";import"./skeleton-uWI541j7.js";import"./use-api-BacX5U62.js";import"./store-1S-8Zyke.js";import"./index-BQtWxsvZ.js";import"./enums-DaHo73SK.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Dho23k3u.js";import"./scale-D1WTxFma.js";import"./flask-conical-Cb8eKVXT.js";import"./square-pen-CQfGDIzU.js";import"./index-CugMSPsp.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-BW2hYWat.js";import"./request-_iQrOSsR.js";import"./trackPosthogEvent-B6o90KaC.js";import"./package-x-CQhPcc_4.js";import"./arrow-up-right-C7nFcJZc.js";import"./chunk-WWGJGFF6-DTxMwmGn.js";import"./badge-DW1zKlew.js";import"./cn-M6QGW1UD.js";import"./Indicator-Bu1a5kv6.js";import"./Button-BQBVW9tJ.js";import"./loader-circle-oG-_W2UD.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const sr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
