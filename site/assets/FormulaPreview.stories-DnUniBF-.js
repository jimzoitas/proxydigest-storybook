import{j as t}from"./iframe-K1R4CZVx.js";import{r as w}from"./ai-output-lZRL6EwH.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-BYcihC4j.js";import{B as b}from"./button-UZHv81v2.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-BUW5WWrs.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-BSlfZoIN.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Cp57WFnh.js";import"./overlay-events-DFs8v9tP.js";import"./as-child-button-NJQ5qqy2.js";import"./AlertDialogTrigger-DS9WzkEB.js";import"./DialogTrigger-Cw-KvERa.js";import"./useIsoLayoutEffect-Ui0tavza.js";import"./useRenderElement-BopUc8DD.js";import"./useOpenInteractionType-B0GAi7Zl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BP4C7i29.js";import"./useOnMount-BUqiGc4H.js";import"./useAnimationFrame-D2IQmd1c.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-s7IYDL4T.js";import"./index-CT-DsFpN.js";import"./index-BoTPHO1j.js";import"./reason-parts-D8LWbB_E.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-B1o38HnF.js";import"./with-selector-DoKHu1VW.js";import"./useValueAsRef-Dxr83XH1.js";import"./FloatingRootStore-BO5FXFvi.js";import"./useOpenChangeComplete-C4KXyQrK.js";import"./useTransitionStatus-DRYyZ2Ur.js";import"./useValueChanged-BcrdzY64.js";import"./store-DmcBanQr.js";import"./useButton-BPGCWeRx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-D75qQ82V.js";import"./composite-DrRmP47D.js";import"./inertValue-3rF6Ztgn.js";import"./usePopupHandleStore-BwcIJwNQ.js";import"./DialogRoot-BwtUAwze.js";import"./x-zBVZhFMx.js";import"./createLucideIcon-DRdgpoQP.js";import"./badge-D0O7YLZE.js";import"./index-B8k91cqS.js";import"./helpers-DaIlAeFp.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-C7A0Txgo.js";import"./accordion-DXTH2x9b.js";import"./accordion-CiuC0P1h.js";import"./slot-JIvDKbzA.js";import"./useRender-D6xiNMxE.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-A3WPQEDO.js";import"./useControlled-0FZp_6kT.js";import"./CompositeList-DW5fDfls.js";import"./useCompositeListItem-DConrr6K.js";import"./useCollapsiblePanel-bWAhXreN.js";import"./chevron-down-BJ-pexiZ.js";import"./skeleton-CSbjpFe5.js";import"./use-api-CcJHmkJt.js";import"./store-BLdNri_T.js";import"./index-BQtWxsvZ.js";import"./enums-Cu1iVjB6.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DvA0H1TF.js";import"./scale-CaYw3b2_.js";import"./flask-conical-DIR2XGCG.js";import"./square-pen-Dvnjo5pE.js";import"./index-BE_x31_X.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-CsSNvbgz.js";import"./request-BqZaldnd.js";import"./trackPosthogEvent-C58cYr8G.js";import"./package-x-Cf5r2Cvx.js";import"./arrow-up-right-C-HYue0O.js";import"./chunk-WWGJGFF6-CqX2QQG2.js";import"./badge-rnxUY154.js";import"./cn-M6QGW1UD.js";import"./Indicator-BSbOZVod.js";import"./Button-C7d2TF4Z.js";import"./loader-circle-S_WldxT7.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const sr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
