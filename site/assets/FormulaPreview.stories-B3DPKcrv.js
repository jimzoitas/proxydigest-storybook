import{j as t}from"./iframe-BoFvwZ_z.js";import{r as w}from"./ai-output-rgkAGQb_.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-BSU4jIRb.js";import{B as b}from"./button-C8mruwEN.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-DIofoKMj.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-DiCCWvUH.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-hwhFLwSe.js";import"./overlay-events-C0OC9oR1.js";import"./as-child-button-Cn3I3LUg.js";import"./AlertDialogTrigger-BthHXNbx.js";import"./DialogTrigger-DG5CWVaA.js";import"./useIsoLayoutEffect-D9PLWPfG.js";import"./useRenderElement-BlTF8QMs.js";import"./useOpenInteractionType-CY0wWaJp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-CgmL7EOZ.js";import"./useOnMount-Yhc9111a.js";import"./useAnimationFrame-S666-2mt.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DKArfAZy.js";import"./index-qocHUfK2.js";import"./index-C2Vl5HY8.js";import"./reason-parts-BrnBRUwd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CgJka2z7.js";import"./with-selector-DjCCC1Jc.js";import"./useValueAsRef-CX3BV7-N.js";import"./FloatingRootStore-BGnDm86T.js";import"./useOpenChangeComplete-JHrhsJtC.js";import"./useTransitionStatus-p027k2SE.js";import"./useValueChanged-DA2Ri49U.js";import"./store-BSZ0lvNb.js";import"./useButton-BIpOFsOv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-Ban0aTrJ.js";import"./composite-DrRmP47D.js";import"./inertValue-CaaieSYX.js";import"./usePopupHandleStore-DGOw_r75.js";import"./DialogRoot-LoMmeZNw.js";import"./x-uTz959Xy.js";import"./createLucideIcon-w4K3RC7v.js";import"./badge-xI-DTDWs.js";import"./index-B8k91cqS.js";import"./helpers-czv1ikXB.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-S2ARtcfK.js";import"./accordion-abJ3G3b6.js";import"./accordion-BwCpH4ql.js";import"./slot-ktVhwQPs.js";import"./useRender-DTv5buBI.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DVWQK3RE.js";import"./useControlled-BMcCD8Hy.js";import"./CompositeList-DQPfbZ5x.js";import"./useCompositeListItem-DgMAAj7P.js";import"./useCollapsiblePanel-gLvdEifJ.js";import"./chevron-down-gOnvCANw.js";import"./skeleton-Bc0D-xnz.js";import"./use-api-g8eHwgKl.js";import"./store-DYpTDjIl.js";import"./index-BQtWxsvZ.js";import"./enums-C4bT7X19.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-bzxVHlB3.js";import"./scale-CmYrgcwf.js";import"./flask-conical-SRHny-1f.js";import"./square-pen-kO237akX.js";import"./index-D_uM02Q_.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-DuRv4gQr.js";import"./request-3_GDMXU5.js";import"./trackPosthogEvent-DuDy4K_R.js";import"./package-x-CGTTBGPr.js";import"./arrow-up-right-Cf2WCJQo.js";import"./chunk-WWGJGFF6-Dqoyy9tu.js";import"./badge-DYfiCOmf.js";import"./cn-M6QGW1UD.js";import"./Indicator-DlXZ7P6o.js";import"./Button-BLatih9R.js";import"./loader-circle-u0UeDO1d.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const sr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
