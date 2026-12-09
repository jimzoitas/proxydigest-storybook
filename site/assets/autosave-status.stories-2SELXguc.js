import{j as a}from"./iframe-CxMNS0z3.js";/* empty css                      */import{u as d,o as l}from"./store-Cmi5iQCa.js";import{B as v}from"./button-BQiQIkqe.js";import{A as c}from"./autosave-status-B2PZa_Ig.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-B3v5Lext.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-B8DU-BdC.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BKzJ5ii5.js";import"./createLucideIcon-BsY0jMre.js";import"./scale-BBhsMyEG.js";import"./flask-conical-D-fwKNc0.js";import"./square-pen-C-E81_aL.js";import"./index-CNry91_W.js";import"./index-ChcImvTB.js";import"./index-Bngh0eIE.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BHO6e7tX.js";import"./useRender-CYjk-AYB.js";import"./useRenderElement-CgYAsuUV.js";import"./Indicator-BmIJK1Qa.js";import"./cn-a2cGjBH1.js";import"./Button-D9A7k9aL.js";import"./useButton-DGiXYbLq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B2xhW-0j.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DXuQekBy.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-BR_qI9so.js";import"./ReactStore-DhIgWMua.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-qUYcxbDA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D8oP--6Y.js";import"./with-selector-Gz6l-z8w.js";import"./FloatingRootStore-bM7EO3w8.js";import"./useOpenChangeComplete-BeeZAv_n.js";import"./useAnimationFrame-DXcfQs-b.js";import"./useOnMount-WXmU5W0J.js";import"./useTimeout-DMUjiaUI.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CKY99hN-.js";import"./store-Dv-0Ud73.js";import"./useValueAsRef-BdGTOPDv.js";import"./useBaseUiId-8hmoI5rs.js";import"./safePolygon-DhurTLNN.js";import"./useFocus-K0-XQ60Z.js";import"./usePopupHandleStore-86xTFU0y.js";import"./FloatingPortalLite-cICV-_R-.js";import"./usePositioner-BZ-KSxyM.js";import"./DirectionContext-BI67QbEh.js";import"./ProxyLoader-kq2udRo0.js";import"./numeric-defaults-CmUSL4q5.js";import"./useTranslation-DNsUW9bx.js";import"./circle-check-CCadGH1D.js";import"./circle-alert-OrCiarSK.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ut={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "loading"
          }
        }
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "success"
          }
        }
      }
    }
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "error"
          }
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <SaveJourney />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "loading"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saving…");
    await userEvent.click(canvas.getByRole("button", {
      name: "success"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saved");
    await userEvent.click(canvas.getByRole("button", {
      name: "error"
    }));
    const details = canvas.getByRole("button", {
      name: "Save failed. Show details"
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await expect(await within(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required");
    await userEvent.keyboard("{Escape}");
    await expect(details).toHaveFocus();
  }
}`,...s.parameters?.docs?.source}}};const Ht=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,Ht as __namedExportsOrder,Ut as default};
