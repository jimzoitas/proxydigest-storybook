import{j as t}from"./iframe-BEV99J4v.js";import{r as w}from"./ai-output-BlozPIZ0.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-DVH_kP3C.js";import{B as b}from"./button-SfHQcRgm.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-QAN0Idcs.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-uDVHSHPc.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-igGj-4-l.js";import"./overlay-events-DcuqQY3y.js";import"./as-child-button-D-1JhpNq.js";import"./AlertDialogTrigger-JQzkC5YQ.js";import"./DialogTrigger-CiF3OnwZ.js";import"./useIsoLayoutEffect-BWe8hBau.js";import"./useRenderElement-Be_yXVG8.js";import"./useOpenInteractionType-srZaoaO_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-D2ONoCO9.js";import"./useOnMount-C2YY0QZ-.js";import"./useAnimationFrame-oxo6o4pR.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DUyLkQic.js";import"./index-hjlM5taA.js";import"./index-DBGqb66k.js";import"./reason-parts-Ce9NYsGn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DHm0A_DX.js";import"./with-selector-BzCzTQfG.js";import"./useValueAsRef-DL8V_dig.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-I3Lwb8Oo.js";import"./useOpenChangeComplete-Dlou8MnR.js";import"./useTransitionStatus-DOmbJiKg.js";import"./useValueChanged-oxRkNTMh.js";import"./store-C7MASxrH.js";import"./useButton-D1fECkXq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DyqorJSx.js";import"./composite-DrRmP47D.js";import"./inertValue-OsdDr5n9.js";import"./usePopupHandleStore-DN2EFmyo.js";import"./DialogRoot-DfQahpwG.js";import"./x-m3_QrNao.js";import"./createLucideIcon-QzCWdexp.js";import"./badge-B6KR8HZS.js";import"./index-B8k91cqS.js";import"./helpers-IpEsf8_G.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-BwECnAUZ.js";import"./accordion-Dwzrswr1.js";import"./accordion-etwkIs3t.js";import"./slot-BusFMuyG.js";import"./useRender-DFqHCebk.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DNxIq33h.js";import"./useControlled-DB9CvJjX.js";import"./CompositeList-CZovprCc.js";import"./useCompositeListItem-B6PVcBfB.js";import"./useCollapsiblePanel-CHHmL_vC.js";import"./chevron-down-CRw8F3lt.js";import"./skeleton-301w9SQS.js";import"./use-api-BifZHJ4d.js";import"./store-Cm-zbGxY.js";import"./index-BQtWxsvZ.js";import"./enums-BB6-RrG4.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BD_zeLA8.js";import"./scale-C5aChO-j.js";import"./flask-conical-CC1cYVKu.js";import"./square-pen-TBUOp_nF.js";import"./index-C5jHhnrL.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-DvR7Gf4K.js";import"./request-D0RivI8-.js";import"./trackPosthogEvent-Co9KUA5X.js";import"./package-x-DDqXkww0.js";import"./arrow-up-right-KOlW5x2L.js";import"./chunk-WWGJGFF6-BBvxiCT4.js";import"./badge-tvnBdITt.js";import"./cn-M6QGW1UD.js";import"./Indicator-CN-ADRtC.js";import"./Button-CivRYL_h.js";import"./loader-circle-BrCIvTd5.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const pr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
