import{j as t}from"./iframe-bx1BQzm6.js";import{r as w}from"./ai-output-DxB63Acf.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-CT2qWQ3H.js";import{B as b}from"./button-BHHVwflt.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-Bq4hl2wq.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-_xDFL4Dy.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-eglmehtx.js";import"./overlay-events-B1zGF0RD.js";import"./as-child-button-BQ8ugrl1.js";import"./AlertDialogTrigger-CwbjT2rE.js";import"./DialogTrigger-JtcYuEbf.js";import"./useIsoLayoutEffect-9pcHsK5O.js";import"./useRenderElement-D0oljFZp.js";import"./useOpenInteractionType-DGlPU9KK.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DYCiqA3v.js";import"./useOnMount-C6B4gTt3.js";import"./useAnimationFrame-Dz6uLpnZ.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-I97tKfGM.js";import"./index-xTWx6iXD.js";import"./index-BxRpWlUK.js";import"./reason-parts-Dnz53NAh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DFRUqh6P.js";import"./with-selector-CO1OmYH1.js";import"./useValueAsRef-CNz25wvN.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BzpfVwP3.js";import"./useOpenChangeComplete-CdV3QwN4.js";import"./useTransitionStatus-Cj0FRuTx.js";import"./useValueChanged-CQ-tgJpf.js";import"./store-Ccrvqmow.js";import"./useButton-Ba9Czrrh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BMeNzec2.js";import"./composite-DrRmP47D.js";import"./inertValue-D3Nmoc8f.js";import"./usePopupHandleStore-D8RzqS7n.js";import"./DialogRoot-CFkMJwhD.js";import"./x-CQwJFxD4.js";import"./createLucideIcon-B-QvU1tI.js";import"./badge-DU17gzJZ.js";import"./index-B8k91cqS.js";import"./helpers-CnpiQYK3.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-CIIzysMc.js";import"./accordion-Dc0dzF8B.js";import"./accordion-WkejFM0a.js";import"./slot-BgchImPt.js";import"./useRender-DbXroS5Q.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-Bx1sITjo.js";import"./useControlled-l_lzF0Fx.js";import"./CompositeList-CdeSN778.js";import"./useCompositeListItem-CCoFBI6s.js";import"./useCollapsiblePanel-DjIoR6SD.js";import"./chevron-down-UTN5wRwx.js";import"./skeleton-F-88rGAt.js";import"./use-api-CiXR3HG_.js";import"./store-Cz8qWU2W.js";import"./index-BQtWxsvZ.js";import"./enums-BiB7w72i.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-B6DwkNUV.js";import"./scale-DHlBhz30.js";import"./flask-conical-kQ2lC6I5.js";import"./square-pen-Cv1Jz277.js";import"./index-BlNnnc4A.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-uzYl4-69.js";import"./request-UCVNXgDW.js";import"./trackPosthogEvent-BgsWN_8O.js";import"./package-x-DYBtS-I3.js";import"./arrow-up-right-CrIAsSpF.js";import"./chunk-WWGJGFF6-D7yx9FS2.js";import"./badge-BnJjnfuw.js";import"./cn-M6QGW1UD.js";import"./Indicator-Cfq33yL3.js";import"./Button-Cba2JScv.js";import"./loader-circle-DmzFjDHV.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const pr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
