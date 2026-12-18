import{j as e,r as i}from"./iframe-BmFy8gx5.js";/* empty css                      */import{B as v}from"./button-B7MOjuOw.js";import{I as j}from"./input-BWeRd6bR.js";import{S as E}from"./side-sheet-Dex_-xG_.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BgtoY8HU.js";import"./useRender-C1RI1sQf.js";import"./useRenderElement-BRUWmUsH.js";import"./Indicator-AUZB7aDo.js";import"./cn-a2cGjBH1.js";import"./Button-BEI8A76w.js";import"./useButton-D27Z3OPS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CMpXMOSj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BM-vnDPm.js";import"./createLucideIcon-DdAF4A4O.js";import"./field-presentation-DKG3XVDz.js";/* empty css                    *//* empty css                            */import"./numeric-defaults-BBH2NAi5.js";import"./sheet-DV8aaM2p.js";/* empty css                 */import"./overlay-dialog-BES6FVSh.js";import"./overlay-events-D0PSJZY4.js";import"./as-child-button-Czd0pmNM.js";import"./AlertDialogTrigger-OKMyzpbs.js";import"./DialogTrigger-CRHqnEid.js";import"./useOpenInteractionType-BWk5PnIl.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-CssjjJGf.js";import"./useOnMount-BomyEwcx.js";import"./useAnimationFrame-DJZ-Hyvf.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-XvlN-JED.js";import"./index-C0HSthtJ.js";import"./index-Bl0Mu4Nq.js";import"./reason-parts-Chyi0V44.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-3ar1Hagy.js";import"./with-selector-CDNp6q0B.js";import"./useValueAsRef-BJ_y1Q__.js";import"./FloatingRootStore-H7qyCmbS.js";import"./useOpenChangeComplete-jlh0XFma.js";import"./useTransitionStatus-Cy6IttdT.js";import"./useValueChanged-BtNHf73Z.js";import"./store-CUd645-I.js";import"./useBaseUiId-C8bLMbVc.js";import"./composite-DrRmP47D.js";import"./inertValue-DGzx0XV9.js";import"./usePopupHandleStore-vh2OUiQT.js";import"./DialogRoot-Bn1vPAFR.js";import"./x-bxYnASmj.js";import"./enums-D4I-nucE.js";import"./tooltip-core-D7kzYxr8.js";import"./tooltip-Bf_TAPNu.js";import"./overlay-anchored-DuX74vK_.js";import"./TooltipProvider-CQhoald4.js";import"./safePolygon-Cf6fROb1.js";import"./useFocus--awnJvLy.js";import"./FloatingPortalLite-D_5Htb0x.js";import"./usePositioner-BhJhsC1_.js";import"./DirectionContext-BZDtEjic.js";import"./PopoverPopup-B4SYvDOu.js";import"./useTriggerFocusGuards-BsfKUEfr.js";import"./useTriggerSwitchTransition-CtWKcz9k.js";import"./useAnchoredPopupScrollLock-Cp6rWloy.js";import"./ToolbarRootContext-CKQCJuKM.js";import"./PreviewCardPopup-Bd_u0ACG.js";import"./use-group-length-CjXeQWZA.js";import"./useTranslation-CO-LdhUb.js";import"./panel-left-frQCYAtD.js";import"./square-pen-CUIGyD3Z.js";import"./external-link-BSRhU5fQ.js";const{expect:C,userEvent:s,waitFor:P,within:d}=__STORYBOOK_MODULE_TEST__;function F(t){const r=i.useId(),[a,n]=i.useState(t.open),[S,p]=i.useState(t.expanded??!1),[w,R]=i.useState("Oat drink"),[k,N]=i.useState("No changes saved.");return i.useEffect(()=>n(t.open),[t.open]),i.useEffect(()=>p(t.expanded??!1),[t.expanded]),e.jsxs("div",{className:"pf-story-regular-stack",children:[e.jsx(v,{onClick:()=>n(!0),children:"Open details sheet"}),e.jsx("p",{role:"status",className:"pf-story-note",children:k}),e.jsx(E,{...t,open:a,expanded:S,onOpenChange:o=>{n(o),t.onOpenChange?.(o)},onExpandedChange:o=>{p(o),t.onExpandedChange?.(o)},onExpandButtonClick:()=>{p(!S),t.onExpandButtonClick?.()},onCancel:()=>{n(!1),t.onCancel()},expandedContent:t.expandedContent&&e.jsxs("div",{className:"pf-story-side-sheet-panel-content",children:[e.jsx("h2",{className:"pf-story-heading-weight",children:"Related specifications"}),e.jsx("p",{className:"pf-story-note",children:"Expanded content belongs to the caller. Width and side are configured on SideSheet."}),e.jsx(v,{variant:"outline",onClick:()=>p(!1),children:"Close expanded panel"}),e.jsx(v,{variant:"outline",onClick:()=>n(!1),children:"Close entire sheet"})]}),children:e.jsxs("form",{id:`form_${t.formName}`,className:"pf-story-side-sheet-panel-body",onSubmit:o=>{o.preventDefault(),N(`Saved ${w}.`),n(!1)},children:[e.jsxs("label",{htmlFor:r,className:"pf-story-side-sheet-field",children:[e.jsx("span",{className:"pf-story-field-label",children:"Formula name"}),e.jsx(j,{id:r,value:w,onChange:o=>R(o.target.value)})]}),e.jsx("p",{className:"pf-story-note",children:"The footer submit button targets this form by its form_ prefix plus formName. A real host supplies its own body and handles cancellation."})]})})]})}const nt={title:"Components/Overlays/Side Sheet",component:E,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:"Application sheet with a fixed base column, optional expandable panel, custom header/footer slots and externally associated form submission. open/onOpenChange belongs to the host. expanded/onExpandedChange can control the second panel; header expansion uses onExpandButtonClick while the footer requests expanded=true. The fixture connects both intentionally. Expanded panels may appear on either side, occupy the full body when hideBase=true, or retain a collapsed navigation strip. Pixel widths remain the existing public API. This overlay is best inspected in a standalone canvas at desktop and narrow widths."}}},args:{open:!1,expanded:!1,title:"Formula details",subtitle:"Draft",description:"Review and edit the formula metadata.",formName:"side-sheet-example",children:null,onCancel:()=>{},submitButtonText:"Save details",cancelButtonText:"Cancel",expandButtonText:"Show specifications",expandedContent:e.jsx("span",{children:"Enabled"}),baseMaxWidthPx:560,expandedMaxWidthPx:1e3,expandPanelWidthPx:440,expandedContentSide:"right",hideFooter:!1,hasDefaultActions:!0,showCloseButton:!0,hideCollapseButton:!0,hideBase:!1,disableExpandButton:!1,hideExpandButton:!1,disableSubmitButton:!1,disableCancelButton:!1},argTypes:{open:{control:"boolean"},expanded:{control:"boolean"},title:{control:"text"},subtitle:{control:"text"},description:{control:"text"},expandedContentSide:{control:"select",options:["left","right"]},contentInset:{control:"select",options:["default","flush"]},paneInset:{control:"select",options:["default","compact"],description:"Flush sheets use a 24px header and SideSheetPaneInset gutter by default. Compact aligns both at 16px. See Product examples / Feedback / Notes side sheet for the split reader."},baseMaxWidthPx:{control:{type:"number",min:280}},expandedMaxWidthPx:{control:"number"},expandPanelWidthPx:{control:{type:"number",min:200}},expandedContent:{control:!1},children:{control:!1},actionButtons:{control:!1},customHeader:{control:!1},customSubmitButton:{control:!1},collapsedBase:{control:!1},onOpenChange:{action:"open changed"},onExpandedChange:{action:"expanded changed"},onCancel:{action:"cancel"},onExpandButtonClick:{action:"header expansion"}},render:t=>e.jsx("div",{className:"pf-story-panel-content",children:e.jsx(F,{...t})})},c={},m={args:{expandedContent:void 0}},u={args:{expanded:!0,expandedContentSide:"left"}},h={args:{expanded:!0,hideBase:!0}},l={args:{expanded:!0,hideBase:!0,collapsedBase:e.jsx("span",{className:"pf-story-side-sheet-vertical-tab-label",children:"Formula list"})}},x={args:{...l.args,contentInset:"flush",paneInset:"compact",collapsedWidth:"preserve",baseMaxWidthPx:350,expandedMaxWidthPx:900,expandPanelWidthPx:800,collapsedBaseWidthPx:52}},f={args:{hideFooter:!0,hideExpandButton:!0,description:"Footerless sheet shell; the host still owns the body interaction."}},g={args:{disableSubmitButton:!0,disableCancelButton:!0,disableExpandButton:!0,disableExpandButtonText:"Select a specification first"}},y={args:{customHeader:e.jsxs("div",{children:[e.jsx("strong",{children:"Formula workspace"}),e.jsx("p",{className:"pf-story-note",children:"Custom header slot"})]}),hasDefaultActions:!1,hideExpandButton:!0,stretchActionButtons:!0,actionButtons:e.jsxs("div",{className:"pf-story-side-sheet-header",children:[e.jsx("span",{className:"pf-story-side-sheet-header-label",children:"Draft changes"}),e.jsx(v,{type:"submit",form:"form_side-sheet-example",children:"Save custom action"})]})}},b={play:async({canvasElement:t})=>{const r=d(t);await s.click(r.getByRole("button",{name:"Open details sheet"}));const a=d(await d(document.body).findByRole("dialog")),n=a.getByRole("textbox",{name:"Formula name"});await s.clear(n),await s.type(n,"Barley drink"),await s.click(a.getByRole("button",{name:"Save details"})),await P(()=>C(r.getByRole("status")).toHaveTextContent("Saved Barley drink."))}},B={play:async({canvasElement:t})=>{const r=d(t);await s.click(r.getByRole("button",{name:"Open details sheet"}));const a=d(await d(document.body).findByRole("dialog"));await s.click(a.getAllByRole("button",{name:"Show specifications"})[0]),await C(a.getByRole("heading",{name:"Related specifications"})).toBeVisible(),await s.click(a.getByRole("button",{name:"Close expanded panel"})),await C(a.queryByRole("heading",{name:"Related specifications"})).toBeNull(),await s.click(a.getAllByRole("button",{name:"Close"})[0])}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    expandedContent: undefined
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true,
    expandedContentSide: "left"
  }
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true,
    hideBase: true
  }
}`,...h.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true,
    hideBase: true,
    collapsedBase: <span className="pf-story-side-sheet-vertical-tab-label">
        Formula list
      </span>
  }
}`,...l.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...CollapsedNavigationStrip.args,
    contentInset: "flush",
    paneInset: "compact",
    collapsedWidth: "preserve",
    baseMaxWidthPx: 350,
    expandedMaxWidthPx: 900,
    expandPanelWidthPx: 800,
    collapsedBaseWidthPx: 52
  }
}`,...x.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    hideFooter: true,
    hideExpandButton: true,
    description: "Footerless sheet shell; the host still owns the body interaction."
  }
}`,...f.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    disableSubmitButton: true,
    disableCancelButton: true,
    disableExpandButton: true,
    disableExpandButtonText: "Select a specification first"
  }
}`,...g.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    customHeader: <div>
        <strong>Formula workspace</strong>
        <p className="pf-story-note">Custom header slot</p>
      </div>,
    hasDefaultActions: false,
    hideExpandButton: true,
    stretchActionButtons: true,
    actionButtons: <div className="pf-story-side-sheet-header">
        <span className="pf-story-side-sheet-header-label">Draft changes</span>
        <Button type="submit" form="form_side-sheet-example">
          Save custom action
        </Button>
      </div>
  }
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open details sheet"
    }));
    const dialog = within(await within(document.body).findByRole("dialog"));
    const input = dialog.getByRole("textbox", {
      name: "Formula name"
    });
    await userEvent.clear(input);
    await userEvent.type(input, "Barley drink");
    await userEvent.click(dialog.getByRole("button", {
      name: "Save details"
    }));
    await waitFor(() => expect(canvas.getByRole("status")).toHaveTextContent("Saved Barley drink."));
  }
}`,...b.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open details sheet"
    }));
    const dialog = within(await within(document.body).findByRole("dialog"));
    await userEvent.click(dialog.getAllByRole("button", {
      name: "Show specifications"
    })[0]);
    await expect(dialog.getByRole("heading", {
      name: "Related specifications"
    })).toBeVisible();
    await userEvent.click(dialog.getByRole("button", {
      name: "Close expanded panel"
    }));
    await expect(dialog.queryByRole("heading", {
      name: "Related specifications"
    })).toBeNull();
    await userEvent.click(dialog.getAllByRole("button", {
      name: "Close"
    })[0]);
  }
}`,...B.parameters?.docs?.source}}};const ot=["Playground","BaseOnly","ExpandedOnLeft","ExpandedOnly","CollapsedNavigationStrip","CompactPreservedStrip","Footerless","DisabledActions","CustomHeaderAndFooter","SubmitAssociatedForm","ExpandAndCollapse"];export{m as BaseOnly,l as CollapsedNavigationStrip,x as CompactPreservedStrip,y as CustomHeaderAndFooter,g as DisabledActions,B as ExpandAndCollapse,u as ExpandedOnLeft,h as ExpandedOnly,f as Footerless,c as Playground,b as SubmitAssociatedForm,ot as __namedExportsOrder,nt as default};
