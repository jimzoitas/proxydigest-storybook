import{j as e,r}from"./iframe-C1Uw95A1.js";/* empty css                      */import{B as b}from"./button-D8wX_hA3.js";import{I as N}from"./input-90Bk8ZCU.js";import{S}from"./side-sheet-CwnTmD8_.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BP4vkAEF.js";import"./useRender-9fAATvTv.js";import"./useRenderElement-BOUFbijY.js";import"./Indicator-ByB4hMYa.js";import"./cn-a2cGjBH1.js";import"./Button-DQ27z6V7.js";import"./useButton-BXGsF3da.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DrDra11v.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DZecxWDn.js";import"./createLucideIcon-Behdp28i.js";import"./field-presentation-4IXZOhKN.js";/* empty css                    *//* empty css                            */import"./numeric-defaults-Cin2B-GS.js";import"./sheet-7-t--x7R.js";/* empty css                 */import"./overlay-dialog-CLamJ0P1.js";import"./overlay-events-CaWj3Dzw.js";import"./as-child-button-BDzGHzrn.js";import"./AlertDialogTrigger-B54TPjiZ.js";import"./DialogTrigger-CyqhImHe.js";import"./useOpenInteractionType-9C5GqBLe.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-X1k4Gz3G.js";import"./useOnMount-DED4UvvB.js";import"./useAnimationFrame-DjtJ4hrV.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-dJDRFHGX.js";import"./index-5uKgLwjo.js";import"./index-tgteNIpd.js";import"./reason-parts-Da4ugyFp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-D1xJF7LW.js";import"./with-selector-fInYX0zH.js";import"./useValueAsRef-5KZFP1tu.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-B-qBMgBz.js";import"./useOpenChangeComplete-DprqEofd.js";import"./useTransitionStatus-AQJM7ORl.js";import"./useValueChanged-B4564Drt.js";import"./store-BlZp5kJd.js";import"./useBaseUiId-BuWQ5Vuy.js";import"./composite-DrRmP47D.js";import"./inertValue-DVYPDurk.js";import"./usePopupHandleStore-ChY8HIIl.js";import"./DialogRoot-syZr9sHd.js";import"./x-Cx08cQLX.js";import"./enums-BTzoKEew.js";import"./tooltip-core-DMSsQ8Fp.js";import"./tooltip-aiHuCi2_.js";import"./overlay-anchored-CEsx9h81.js";import"./TooltipProvider-D120D7IM.js";import"./safePolygon-2RqHnO7V.js";import"./useFocus-DUI3qUGN.js";import"./FloatingPortalLite-CFdDWx0K.js";import"./usePositioner-D_b19J2T.js";import"./DirectionContext-D6dMjFm_.js";import"./PopoverPopup-CeNBkEf9.js";import"./useTriggerFocusGuards-CUgCoOhb.js";import"./useTriggerSwitchTransition-CUVNWQcf.js";import"./useAnchoredPopupScrollLock-DkAJP2Bf.js";import"./ToolbarRootContext-Bs73zPdF.js";import"./PreviewCardPopup-Bnpw_e4b.js";import"./use-group-length-BPdGTRAY.js";import"./useTranslation-5OK_vfrg.js";import"./panel-left-fyOTrU-X.js";import"./square-pen-BB9GV_Ez.js";import"./external-link-BGJ-HQJ1.js";const{expect:v,userEvent:s,waitFor:j,within:l}=__STORYBOOK_MODULE_TEST__;function O(t){const i=r.useId(),[a,n]=r.useState(t.open),[C,d]=r.useState(t.expanded??!1),[w,E]=r.useState("Oat drink"),[R,k]=r.useState("No changes saved.");return r.useEffect(()=>n(t.open),[t.open]),r.useEffect(()=>d(t.expanded??!1),[t.expanded]),e.jsxs("div",{className:"pf-story-regular-stack",children:[e.jsx(b,{onClick:()=>n(!0),children:"Open details sheet"}),e.jsx("p",{role:"status",className:"pf-story-note",children:R}),e.jsx(S,{...t,open:a,expanded:C,onOpenChange:o=>{n(o),t.onOpenChange?.(o)},onExpandedChange:o=>{d(o),t.onExpandedChange?.(o)},onExpandButtonClick:()=>{d(!C),t.onExpandButtonClick?.()},onCancel:()=>{n(!1),t.onCancel()},expandedContent:t.expandedContent&&e.jsxs("div",{className:"pf-story-side-sheet-panel-content",children:[e.jsx("h2",{className:"pf-story-heading-weight",children:"Related specifications"}),e.jsx("p",{className:"pf-story-note",children:"Expanded content belongs to the caller. Width and side are configured on SideSheet."}),e.jsx(b,{variant:"outline",onClick:()=>d(!1),children:"Close expanded panel"}),e.jsx(b,{variant:"outline",onClick:()=>n(!1),children:"Close entire sheet"})]}),children:e.jsxs("form",{id:`form_${t.formName}`,className:"pf-story-side-sheet-panel-body",onSubmit:o=>{o.preventDefault(),k(`Saved ${w}.`),n(!1)},children:[e.jsxs("label",{htmlFor:i,className:"pf-story-side-sheet-field",children:[e.jsx("span",{className:"pf-story-field-label",children:"Formula name"}),e.jsx(N,{id:i,value:w,onChange:o=>E(o.target.value)})]}),e.jsx("p",{className:"pf-story-note",children:"The footer submit button targets this form by its form_ prefix plus formName. A real host supplies its own body and handles cancellation."})]})})]})}const nt={title:"Components/Overlays/Side Sheet",component:S,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:"Application sheet with a fixed base column, optional expandable panel, custom header/footer slots and externally associated form submission. open/onOpenChange belongs to the host. expanded/onExpandedChange can control the second panel; header expansion uses onExpandButtonClick while the footer requests expanded=true. The fixture connects both intentionally. Expanded panels may appear on either side, occupy the full body when hideBase=true, or retain a collapsed navigation strip. Pixel widths remain the existing public API. This overlay is best inspected in a standalone canvas at desktop and narrow widths."}}},args:{open:!1,expanded:!1,title:"Formula details",subtitle:"Draft",description:"Review and edit the formula metadata.",formName:"side-sheet-example",children:null,onCancel:()=>{},submitButtonText:"Save details",cancelButtonText:"Cancel",expandButtonText:"Show specifications",expandedContent:e.jsx("span",{children:"Enabled"}),baseMaxWidthPx:560,expandedMaxWidthPx:1e3,expandPanelWidthPx:440,expandedContentSide:"right",hideFooter:!1,hasDefaultActions:!0,showCloseButton:!0,hideCollapseButton:!0,hideBase:!1,disableExpandButton:!1,hideExpandButton:!1,disableSubmitButton:!1,disableCancelButton:!1},argTypes:{open:{control:"boolean"},expanded:{control:"boolean"},title:{control:"text"},subtitle:{control:"text"},description:{control:"text"},expandedContentSide:{control:"select",options:["left","right"]},baseMaxWidthPx:{control:{type:"number",min:280}},expandedMaxWidthPx:{control:"number"},expandPanelWidthPx:{control:{type:"number",min:200}},expandedContent:{control:!1},children:{control:!1},actionButtons:{control:!1},customHeader:{control:!1},customSubmitButton:{control:!1},collapsedBase:{control:!1},onOpenChange:{action:"open changed"},onExpandedChange:{action:"expanded changed"},onCancel:{action:"cancel"},onExpandButtonClick:{action:"header expansion"}},render:t=>e.jsx("div",{className:"pf-story-panel-content",children:e.jsx(O,{...t})})},p={},c={args:{expandedContent:void 0}},m={args:{expanded:!0,expandedContentSide:"left"}},u={args:{expanded:!0,hideBase:!0}},h={args:{expanded:!0,hideBase:!0,collapsedBase:e.jsx("span",{className:"pf-story-side-sheet-vertical-tab-label",children:"Formula list"})}},x={args:{hideFooter:!0,hideExpandButton:!0,description:"Footerless sheet shell; the host still owns the body interaction."}},f={args:{disableSubmitButton:!0,disableCancelButton:!0,disableExpandButton:!0,disableExpandButtonText:"Select a specification first"}},y={args:{customHeader:e.jsxs("div",{children:[e.jsx("strong",{children:"Formula workspace"}),e.jsx("p",{className:"pf-story-note",children:"Custom header slot"})]}),hasDefaultActions:!1,hideExpandButton:!0,stretchActionButtons:!0,actionButtons:e.jsxs("div",{className:"pf-story-side-sheet-header",children:[e.jsx("span",{className:"pf-story-side-sheet-header-label",children:"Draft changes"}),e.jsx(b,{type:"submit",form:"form_side-sheet-example",children:"Save custom action"})]})}},g={play:async({canvasElement:t})=>{const i=l(t);await s.click(i.getByRole("button",{name:"Open details sheet"}));const a=l(await l(document.body).findByRole("dialog")),n=a.getByRole("textbox",{name:"Formula name"});await s.clear(n),await s.type(n,"Barley drink"),await s.click(a.getByRole("button",{name:"Save details"})),await j(()=>v(i.getByRole("status")).toHaveTextContent("Saved Barley drink."))}},B={play:async({canvasElement:t})=>{const i=l(t);await s.click(i.getByRole("button",{name:"Open details sheet"}));const a=l(await l(document.body).findByRole("dialog"));await s.click(a.getAllByRole("button",{name:"Show specifications"})[0]),await v(a.getByRole("heading",{name:"Related specifications"})).toBeVisible(),await s.click(a.getByRole("button",{name:"Close expanded panel"})),await v(a.queryByRole("heading",{name:"Related specifications"})).toBeNull(),await s.click(a.getAllByRole("button",{name:"Close"})[0])}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    expandedContent: undefined
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true,
    expandedContentSide: "left"
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true,
    hideBase: true
  }
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true,
    hideBase: true,
    collapsedBase: <span className="pf-story-side-sheet-vertical-tab-label">
        Formula list
      </span>
  }
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    hideFooter: true,
    hideExpandButton: true,
    description: "Footerless sheet shell; the host still owns the body interaction."
  }
}`,...x.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    disableSubmitButton: true,
    disableCancelButton: true,
    disableExpandButton: true,
    disableExpandButtonText: "Select a specification first"
  }
}`,...f.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}};const ot=["Playground","BaseOnly","ExpandedOnLeft","ExpandedOnly","CollapsedNavigationStrip","Footerless","DisabledActions","CustomHeaderAndFooter","SubmitAssociatedForm","ExpandAndCollapse"];export{c as BaseOnly,h as CollapsedNavigationStrip,y as CustomHeaderAndFooter,f as DisabledActions,B as ExpandAndCollapse,m as ExpandedOnLeft,u as ExpandedOnly,x as Footerless,p as Playground,g as SubmitAssociatedForm,ot as __namedExportsOrder,nt as default};
